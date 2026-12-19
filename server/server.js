const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const db = require('./db');
const catalogSync = require('./catalogSync');
const aiService = require('./aiService');
const driveService = require('./driveService');
const paymentService = require('./paymentService');

const app = express();
const PORT = process.env.PORT || 5001;

// ==========================================
// SECURITY: HMAC TOKEN & RATE-LIMIT HELPERS
// ==========================================
const adminLoginFailures = new Map(); // IP -> { count, lockedUntil }

function signToken(payloadObj, ttlMs) {
  const secret = db.getAuthSecret();
  const payload = {
    ...payloadObj,
    iat: Date.now(),
    exp: Date.now() + ttlMs
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(tokenStr) {
  if (!tokenStr || typeof tokenStr !== 'string' || !tokenStr.includes('.')) return null;
  try {
    const [encoded, sig] = tokenStr.split('.');
    const secret = db.getAuthSecret();
    const expected = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

function extractBearerToken(req) {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  return req.headers['x-admin-token'] || req.query?.admin_token || null;
}

function getAuthenticatedAdmin(req) {
  const tok = extractBearerToken(req);
  const payload = verifyToken(tok);
  if (payload && payload.role === 'Admin') return payload;
  return null;
}

function requireAdmin(req, res, next) {
  const admin = getAuthenticatedAdmin(req);
  if (!admin) {
    return res.status(401).json({
      success: false,
      error: 'Unauthorized: Valid Studio Admin session is required.'
    });
  }
  req.adminUser = admin;
  next();
}

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Remote persistence sync + anti-stale-cache middleware for Vercel / serverless multi-instance consistency
app.use(async (req, res, next) => {
  try {
    if (req.path.startsWith('/api')) {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
    }

    if (db.isRemotePersistenceEnabled() && req.path.startsWith('/api')) {
      const isMutation = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method);
      const isCriticalRead =
        req.path === '/api/settings' ||
        req.path === '/api/printing-config' ||
        req.path.startsWith('/api/admin');
      await db.syncFromRemote(isMutation || isCriticalRead);

      if (isMutation) {
        const origJson = res.json.bind(res);
        res.json = (body) => {
          if (res.statusCode >= 400) {
            return origJson(body);
          }
          db.flushRemote()
            .catch((err) => console.warn('[Server] Remote flush warning:', err.message))
            .finally(() => origJson(body));
          return res;
        };
      }
    }
  } catch (err) {
    console.warn('[Server] Sync middleware notice:', err.message);
  }
  next();
});

// Static uploads serving
const uploadsDir = process.env.VERCEL
  ? path.join('/tmp', 'uploads')
  : path.join(__dirname, 'uploads');
try {
  if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
} catch (e) {
  console.warn('[Server] Could not create uploadsDir:', e.message);
}
app.use('/uploads', express.static(uploadsDir));

// Static catalog images serving (from local public/catalog-images, or external drive fallback)
const localPublicCatalog = path.join(__dirname, '..', 'public', 'catalog-images');
const defaultDrivePath = '/Volumes/STUDIO/AKSHAR/AKSHAR 1TB/AKSHAR SALES/|| Akshar PrintShop Pro';

app.use('/catalog-images', (req, res, next) => {
  if (req.url && (req.url.includes('/00.%20Personalized%20Print%20Service') || req.url.includes('/00.%20'))) {
    req.url = req.url.replace('/00.%20', '/00%20');
  }
  next();
});

if (fs.existsSync(localPublicCatalog)) {
  console.log('[Server] Serving catalog images from public/catalog-images:', localPublicCatalog);
  app.use('/catalog-images', express.static(localPublicCatalog));
}
if (fs.existsSync(defaultDrivePath)) {
  console.log('[Server] Serving catalog images fallback from external volume:', defaultDrivePath);
  app.use('/catalog-images', express.static(defaultDrivePath));
}

// Multer Storage Configuration
const customerPhotosStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dest = path.join(uploadsDir, 'customer-photos');
    try {
      if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    } catch (e) {}
    cb(null, dest);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'photo-' + uniqueSuffix + path.extname(file.originalname));
  }
});
const uploadPhotos = multer({
  storage: customerPhotosStorage,
  limits: { fileSize: 30 * 1024 * 1024 } // 30MB
});

const paymentProofsStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dest = path.join(uploadsDir, 'payment-proofs');
    try {
      if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    } catch (e) {}
    cb(null, dest);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'payment-' + uniqueSuffix + path.extname(file.originalname));
  }
});
const uploadPaymentScreenshot = multer({
  storage: paymentProofsStorage,
  limits: { fileSize: 15 * 1024 * 1024 }
});

const designProofsStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dest = path.join(uploadsDir, 'design-proofs');
    try {
      if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    } catch (e) {}
    cb(null, dest);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'proof-' + uniqueSuffix + path.extname(file.originalname));
  }
});
const uploadDesignProof = multer({
  storage: designProofsStorage,
  limits: { fileSize: 30 * 1024 * 1024 }
});

// ==========================================
// 1. PRODUCTS & CATEGORIES
// ==========================================
app.get('/api/products', (req, res) => {
  const { category, search, featured } = req.query;
  const products = db.getProducts({ category, search, featured: featured === 'true' });
  res.json({ success: true, count: products.length, data: products });
});

app.get('/api/products/:sku', (req, res) => {
  const product = db.getProductById(req.params.sku);
  if (!product) {
    return res.status(404).json({ success: false, error: 'Product not found' });
  }
  res.json({ success: true, data: product });
});

app.post('/api/products', requireAdmin, (req, res) => {
  const product = db.saveProduct(req.body);
  db.logAudit({
    user: req.body.updated_by || 'Admin',
    action: req.body.id ? 'Updated Product' : 'Created Product',
    entity_type: 'Product',
    entity_id: product.sku,
    new_value: product.name
  });
  res.json({ success: true, data: product });
});

app.delete('/api/products/:id', requireAdmin, (req, res) => {
  db.deleteProduct(req.params.id);
  db.logAudit({
    user: 'Admin',
    action: 'Deleted Product',
    entity_type: 'Product',
    entity_id: req.params.id
  });
  res.json({ success: true, message: 'Product deleted' });
});

app.get('/api/categories', (req, res) => {
  res.json({ success: true, data: db.getCategories() });
});

app.post('/api/categories', requireAdmin, (req, res) => {
  const category = db.saveCategory(req.body);
  res.json({ success: true, data: category });
});

// ==========================================
// 2. FILE UPLOADS
// ==========================================
app.post('/api/upload', uploadPhotos.array('photos', 25), (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, error: 'No files uploaded' });
    }
    const uploadedUrls = req.files.map(f => `/uploads/customer-photos/${f.filename}`);
    res.json({ success: true, urls: uploadedUrls, count: uploadedUrls.length });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/upload-payment-screenshot', uploadPaymentScreenshot.single('screenshot'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'No screenshot provided' });
    }
    const url = `/uploads/payment-proofs/${req.file.filename}`;
    res.json({ success: true, url });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/upload-design-proof', uploadDesignProof.single('proof'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'No proof file provided' });
    }
    const url = `/uploads/design-proofs/${req.file.filename}`;
    res.json({ success: true, url });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==========================================
// 3. ORDERS
// ==========================================
app.get('/api/orders', requireAdmin, (req, res) => {
  const { order_status, payment_status, search } = req.query;
  const orders = db.getOrders({ order_status, payment_status, search });
  res.json({ success: true, count: orders.length, data: orders });
});

app.get('/api/orders/:orderNumber', (req, res) => {
  const order = db.getOrderById(req.params.orderNumber);
  if (!order) {
    return res.status(404).json({ success: false, error: 'Order not found' });
  }
  res.json({ success: true, data: order });
});

app.post('/api/orders', async (req, res) => {
  try {
    const rawOrder = req.body;
    if (!rawOrder.customer_name || !rawOrder.customer_phone || !rawOrder.items || rawOrder.items.length === 0) {
      return res.status(400).json({ success: false, error: 'Incomplete order details' });
    }

    // Require registered & Admin-approved customer for print orders
    const cleanPhone = String(rawOrder.customer_phone).replace(/[^0-9]/g, '').slice(-10);
    const cust = db.getCustomerByPhone(cleanPhone);
    const tokPayload = verifyToken(extractBearerToken(req));
    const hasApprovedToken = Boolean(tokPayload && tokPayload.role === 'Customer' && tokPayload.status === 'approved');
    if (!cust || cust.status !== 'approved') {
      if (!hasApprovedToken) {
        return res.status(403).json({
          success: false,
          error: !cust
            ? 'Registration required: Please register and wait for Admin approval before placing print orders.'
            : 'Account pending approval: Your registration is currently under Admin review.'
        });
      }
    }

    // Create order with guaranteed unique order number: CRQ-YYYYMMDD-XXXX
    const order = db.createOrder(rawOrder);

    // Sync order folder structure to Google Drive / local storage hierarchy
    driveService.syncOrderToGoogleDrive(order).catch(err => {
      console.warn('[Server] Background Drive sync notice:', err.message);
    });

    db.logAudit({
      user: order.customer_name,
      action: 'Placed New Order',
      entity_type: 'Order',
      entity_id: order.order_number,
      new_value: `₹${order.grand_total}`
    });

    res.json({ success: true, data: order });
  } catch (err) {
    console.error('Order creation error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.patch('/api/orders/:orderNumber/status', requireAdmin, (req, res) => {
  const { order_status, user_email } = req.body;
  const order = db.getOrderById(req.params.orderNumber);
  if (!order) {
    return res.status(404).json({ success: false, error: 'Order not found' });
  }

  const prevStatus = order.order_status;
  const updated = db.updateOrder(req.params.orderNumber, { order_status });

  // Update timeline
  if (updated && updated.timeline) {
    const tIdx = updated.timeline.findIndex(t => t.status === order_status);
    if (tIdx >= 0) {
      for (let i = 0; i <= tIdx; i++) {
        updated.timeline[i].completed = true;
        updated.timeline[i].current = (i === tIdx);
      }
      db.updateOrder(req.params.orderNumber, { timeline: updated.timeline });
    }
  }

  db.logAudit({
    user: user_email || 'Admin',
    action: 'Changed Order Status',
    entity_type: 'Order',
    entity_id: req.params.orderNumber,
    prev_value: prevStatus,
    new_value: order_status
  });

  res.json({ success: true, data: updated });
});

app.delete('/api/orders/:orderNumber', requireAdmin, (req, res) => {
  const success = db.deleteOrder(req.params.orderNumber);
  if (!success) {
    return res.status(404).json({ success: false, error: 'Order not found' });
  }
  db.logAudit({
    user: 'Admin',
    action: 'Deleted Order',
    entity_type: 'Order',
    entity_id: req.params.orderNumber
  });
  res.json({ success: true, message: 'Order deleted successfully' });
});

app.delete('/api/customers/:id', requireAdmin, (req, res) => {
  const success = db.deleteCustomer(req.params.id);
  if (!success) {
    return res.status(404).json({ success: false, error: 'Customer not found' });
  }
  res.json({ success: true, message: 'Customer deleted successfully' });
});

// Endpoint: Download all customer uploaded photos for an order as ZIP
app.get('/api/orders/:orderNumber/download-photos', requireAdmin, async (req, res) => {
  try {
    const { orderNumber } = req.params;
    const order = db.getOrderById(orderNumber);
    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }

    // Collect all customer uploaded photos
    const photoList = [];
    (order.items || []).forEach(item => {
      (item.customization?.photos || []).forEach((p, idx) => {
        const url = typeof p === 'string' ? p : p.url;
        const name = typeof p === 'object' && p.name ? p.name : `Photo_${idx + 1}.jpg`;
        if (url) photoList.push({ url, name, itemTitle: item.product_name });
      });
    });

    if (photoList.length === 0) {
      return res.status(404).json({ success: false, error: 'No customer uploaded photos found for this order' });
    }

    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="${order.order_number}_Customer_Photos.zip"`);

    const archiverModule = await import('archiver');
    const ZipArchive = archiverModule.ZipArchive || archiverModule.default?.ZipArchive;
    const archive = new ZipArchive({ zlib: { level: 9 } });
    archive.on('error', (err) => {
      console.error('Archiver error:', err);
      if (!res.headersSent) res.status(500).send({ error: err.message });
    });
    archive.pipe(res);

    for (let i = 0; i < photoList.length; i++) {
      const { url, name } = photoList[i];
      if (url.startsWith('/uploads/customer-photos/')) {
        const filePath = path.join(uploadsDir, 'customer-photos', path.basename(url));
        if (fs.existsSync(filePath)) {
          const entryName = `${String(i + 1).padStart(2, '0')}_${name || path.basename(url)}`;
          archive.file(filePath, { name: entryName });
        }
      } else if (url.startsWith('data:image/')) {
        try {
          const matches = url.match(/^data:image\/([a-zA-Z0-9]+);base64,(.+)$/);
          if (matches) {
            const ext = matches[1] === 'jpeg' ? 'jpg' : matches[1];
            const buffer = Buffer.from(matches[2], 'base64');
            archive.append(buffer, { name: `${String(i + 1).padStart(2, '0')}_Photo.${ext}` });
          }
        } catch (e) {
          // ignore
        }
      } else if (url.startsWith('http')) {
        try {
          const imgRes = await fetch(url);
          if (imgRes.ok) {
            const arrayBuffer = await imgRes.arrayBuffer();
            archive.append(Buffer.from(arrayBuffer), { name: `${String(i + 1).padStart(2, '0')}_${name || 'photo.jpg'}` });
          }
        } catch (e) {
          console.warn('[Download Photos] Failed to fetch external URL:', url);
        }
      }
    }

    // Also include Order_Details receipt if it exists
    if (order.local_storage_path) {
      const manifestPath = path.join(order.local_storage_path, 'Order_Details.html');
      if (fs.existsSync(manifestPath)) {
        archive.file(manifestPath, { name: 'Order_Details.html' });
      }
    }

    await archive.finalize();
  } catch (err) {
    console.error('Error generating photo ZIP:', err);
    if (!res.headersSent) {
      res.status(500).json({ success: false, error: err.message });
    }
  }
});


// ==========================================
// 3.1 ADMIN AUTH & USER APPROVAL MANAGEMENT
// ==========================================
app.post('/api/admin/login', (req, res) => {
  const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
  const tracker = adminLoginFailures.get(ip) || { count: 0, lockedUntil: 0 };
  if (tracker.lockedUntil && Date.now() < tracker.lockedUntil) {
    const mins = Math.ceil((tracker.lockedUntil - Date.now()) / 60000);
    return res.status(429).json({
      success: false,
      error: `Too many failed attempts. Try again in ${mins} minute(s).`
    });
  }

  const { password, email } = req.body || {};
  if (!password || !db.verifyAdminCredentials(password)) {
    tracker.count += 1;
    if (tracker.count >= 5) {
      tracker.lockedUntil = Date.now() + 15 * 60 * 1000;
      tracker.count = 0;
    }
    adminLoginFailures.set(ip, tracker);
    return res.status(401).json({
      success: false,
      error: 'Invalid studio password. Access denied.'
    });
  }

  adminLoginFailures.delete(ip);
  const adminEmail = email || 'admin@printshoppro.in';
  const token = signToken({ role: 'Admin', email: adminEmail }, 12 * 60 * 60 * 1000);
  db.logAudit({
    user: adminEmail,
    action: 'Admin Login',
    entity_type: 'Security',
    entity_id: ip
  });
  res.json({
    success: true,
    token,
    user: {
      id: 'admin-studio',
      name: 'Akshar (Studio Admin)',
      email: adminEmail,
      role: 'Admin'
    }
  });
});

app.get('/api/admin/session', requireAdmin, (req, res) => {
  res.json({
    success: true,
    user: {
      id: 'admin-studio',
      name: 'Akshar (Studio Admin)',
      email: req.adminUser.email || 'admin@printshoppro.in',
      role: 'Admin'
    }
  });
});

app.post('/api/admin/change-password', requireAdmin, (req, res) => {
  const { current_password, new_password } = req.body || {};
  if (!current_password || !new_password) {
    return res.status(400).json({ success: false, error: 'Current password and new password are required.' });
  }
  if (!db.verifyAdminCredentials(current_password)) {
    return res.status(401).json({ success: false, error: 'Current studio password is incorrect.' });
  }
  if (String(new_password).trim().length < 8) {
    return res.status(400).json({ success: false, error: 'New password must be at least 8 characters.' });
  }
  db.setAdminPassword(String(new_password).trim());
  db.logAudit({
    user: req.adminUser.email || 'Admin',
    action: 'Changed Studio Admin Password',
    entity_type: 'Security',
    entity_id: 'AdminPassword'
  });
  res.json({ success: true, message: 'Studio Admin Password updated successfully.' });
});

app.get('/api/admin/users', requireAdmin, (req, res) => {
  const users = db.getCustomersForAdmin();
  res.json({
    success: true,
    data: users,
    counts: {
      total: users.length,
      pending: users.filter(u => (u.status || 'pending') === 'pending').length,
      approved: users.filter(u => u.status === 'approved').length,
      rejected: users.filter(u => u.status === 'rejected').length
    }
  });
});

app.patch('/api/admin/users/:id/status', requireAdmin, (req, res) => {
  const { status, approval_note } = req.body || {};
  if (!['approved', 'rejected', 'pending'].includes(status)) {
    return res.status(400).json({ success: false, error: 'Invalid status. Use approved, rejected, or pending.' });
  }
  const updated = db.updateCustomerStatus(req.params.id, {
    status,
    approval_note: approval_note || '',
    reviewed_by: req.adminUser?.email || 'Studio Admin'
  });
  if (!updated) {
    return res.status(404).json({ success: false, error: 'User not found.' });
  }
  db.logAudit({
    user: req.adminUser?.email || 'Admin',
    action: `User ${status.toUpperCase()}`,
    entity_type: 'Customer',
    entity_id: updated.phone || updated.id,
    new_value: `${updated.name} (${status})`
  });
  res.json({ success: true, data: updated });
});

app.delete('/api/admin/users/:id', requireAdmin, (req, res) => {
  const ok = db.deleteCustomer(req.params.id);
  if (!ok) {
    return res.status(404).json({ success: false, error: 'User not found.' });
  }
  db.logAudit({
    user: req.adminUser?.email || 'Admin',
    action: 'Deleted Registered User',
    entity_type: 'Customer',
    entity_id: req.params.id
  });
  res.json({ success: true, message: 'User removed.' });
});

// ==========================================
// 3.2 CUSTOMER REGISTRATION, APPROVAL & AUTH
// ==========================================
const customerOtpStore = new Map();

app.post('/api/customer/register', (req, res) => {
  try {
    const { name, phone, email, business_name, city, state, purpose, pin } = req.body || {};
    const cleanName = String(name || '').trim();
    const cleanPhone = String(phone || '').replace(/[^0-9]/g, '').slice(-10);
    const cleanPin = String(pin || '').trim();

    if (cleanName.length < 2) {
      return res.status(400).json({ success: false, error: 'તમારું પૂરું નામ દાખલ કરવું ફરજિયાત છે (Valid full name required).' });
    }
    if (cleanPhone.length !== 10) {
      return res.status(400).json({ success: false, error: 'Valid 10-digit mobile number is required.' });
    }
    if (cleanPin.length < 4) {
      return res.status(400).json({ success: false, error: 'Please create a 4+ character password/PIN for login.' });
    }

    const result = db.registerCustomer({
      name: cleanName,
      phone: cleanPhone,
      email: String(email || '').trim(),
      business_name: String(business_name || '').trim(),
      city: String(city || '').trim(),
      state: String(state || '').trim(),
      purpose: purpose || 'Both',
      pin: cleanPin
    });

    if (result.alreadyApproved) {
      return res.status(409).json({
        success: false,
        alreadyApproved: true,
        error: 'This mobile number is already registered and approved. Please use Login tab.'
      });
    }

    db.logAudit({
      user: cleanName,
      action: 'New User Registration (Pending Admin Approval)',
      entity_type: 'Customer',
      entity_id: cleanPhone,
      new_value: `${cleanName} • ${business_name || city || 'General'}`
    });

    res.json({
      success: true,
      pendingApproval: true,
      message: 'Registration submitted! Admin review and approval is required before accessing prices, orders, or downloads.',
      customer: result.customer
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/customer/login', (req, res) => {
  try {
    const { phone, pin } = req.body || {};
    const cleanPhone = String(phone || '').replace(/[^0-9]/g, '').slice(-10);
    if (cleanPhone.length !== 10 || !pin) {
      return res.status(400).json({ success: false, error: 'Mobile number and Password/PIN are required.' });
    }

    const authRes = db.authenticateCustomer({ phone: cleanPhone, pin: String(pin).trim() });
    if (!authRes.found) {
      return res.status(404).json({
        success: false,
        notRegistered: true,
        error: 'આ નંબર રજીસ્ટર નથી. કૃપા કરીને પહેલા નવું રજીસ્ટ્રેશન કરો (Mobile number not registered. Please sign up first).'
      });
    }
    if (!authRes.validPin) {
      return res.status(401).json({ success: false, error: 'Incorrect Password/PIN. Please try again.' });
    }

    const customer = authRes.customer;
    const orders = db.getOrdersByCustomerPhone(cleanPhone);
    const token =
      customer.status === 'approved'
        ? signToken({ role: 'Customer', id: customer.id, phone: customer.phone, status: 'approved' }, 30 * 24 * 60 * 60 * 1000)
        : null;

    res.json({
      success: true,
      customer,
      orders,
      token
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/customer/me', (req, res) => {
  try {
    const tok = extractBearerToken(req);
    const payload = verifyToken(tok);
    const phone = payload?.phone || req.query.phone;
    if (!phone) {
      return res.status(400).json({ success: false, error: 'Customer phone or token required.' });
    }
    const cust = db.getCustomerByPhone(phone);
    if (!cust) {
      return res.status(404).json({ success: false, error: 'Customer not found' });
    }
    const sanitized = db.sanitizeCustomer(cust);
    const orders = db.getOrdersByCustomerPhone(sanitized.phone);
    const token =
      sanitized.status === 'approved'
        ? signToken({ role: 'Customer', id: sanitized.id, phone: sanitized.phone, status: 'approved' }, 30 * 24 * 60 * 60 * 1000)
        : null;
    res.json({ success: true, customer: sanitized, orders, token });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/customer/send-otp', (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) {
      return res.status(400).json({ success: false, error: 'Phone number is required' });
    }
    const cleanPhone = String(phone).replace(/[^0-9]/g, '').slice(-10);
    if (cleanPhone.length !== 10) {
      return res.status(400).json({ success: false, error: 'Please enter a valid 10-digit mobile number' });
    }

    const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
    customerOtpStore.set(cleanPhone, {
      otp: generatedOtp,
      expiresAt: Date.now() + 10 * 60 * 1000
    });

    const existing = db.getCustomerByPhone(cleanPhone);

    res.json({
      success: true,
      message: `OTP sent successfully to +91 ${cleanPhone}`,
      demoOtp: generatedOtp,
      existing: !!existing,
      customerName: existing ? existing.name : ''
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/customer/verify-otp', (req, res) => {
  try {
    const { phone, otp, name, email, business_name, city, state, purpose } = req.body;
    if (!phone || !otp) {
      return res.status(400).json({ success: false, error: 'Phone and OTP are required' });
    }
    const cleanPhone = String(phone).replace(/[^0-9]/g, '').slice(-10);
    const cleanName = name ? String(name).trim() : '';
    if (!cleanName) {
      return res.status(400).json({
        success: false,
        error: 'તમારું પૂરું નામ દાખલ કરવું ફરજિયાત છે (Your Full Name is required).'
      });
    }

    const stored = customerOtpStore.get(cleanPhone);
    const isValid = stored && stored.otp === String(otp).trim() && stored.expiresAt > Date.now();
    if (!isValid) {
      return res.status(400).json({ success: false, error: 'Invalid or expired OTP code. Please check and try again.' });
    }

    customerOtpStore.delete(cleanPhone);

    let customer = db.getCustomerByPhone(cleanPhone);
    if (!customer) {
      const reg = db.registerCustomer({
        name: cleanName,
        phone: cleanPhone,
        email,
        business_name,
        city,
        state,
        purpose,
        pin: cleanPhone.slice(-4)
      });
      customer = reg.customer;
    } else {
      customer.name = cleanName;
      if (email && email.trim()) customer.email = email.trim();
      customer.last_login = new Date().toISOString();
      db.save();
      customer = db.sanitizeCustomer(customer);
    }

    const orders = db.getOrdersByCustomerPhone(cleanPhone);
    const token =
      customer.status === 'approved'
        ? signToken({ role: 'Customer', id: customer.id, phone: customer.phone, status: 'approved' }, 30 * 24 * 60 * 60 * 1000)
        : null;

    res.json({
      success: true,
      message: customer.status === 'approved' ? 'Logged in successfully' : 'Registration pending Admin approval',
      customer,
      orders,
      token
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/customer/orders', (req, res) => {
  try {
    const { phone } = req.query;
    if (!phone) {
      return res.status(400).json({ success: false, error: 'Phone number parameter is required' });
    }
    const cleanPhone = String(phone).replace(/[^0-9]/g, '').slice(-10);
    const orders = db.getOrdersByCustomerPhone(cleanPhone);
    res.json({ success: true, count: orders.length, data: orders });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.put('/api/customer/profile', (req, res) => {
  try {
    const { phone, name, email, saved_address, business_name, city, state } = req.body;
    if (!phone) {
      return res.status(400).json({ success: false, error: 'Phone is required' });
    }
    const cleanPhone = String(phone).replace(/[^0-9]/g, '').slice(-10);
    let customer = db.getCustomerByPhone(cleanPhone);
    if (!customer) {
      return res.status(404).json({ success: false, error: 'Customer not registered' });
    }
    if (name !== undefined) customer.name = name;
    if (email !== undefined) customer.email = email;
    if (business_name !== undefined) customer.business_name = business_name;
    if (city !== undefined) customer.city = city;
    if (state !== undefined) customer.state = state;
    if (saved_address !== undefined) customer.saved_address = saved_address;
    db.save();
    res.json({ success: true, customer: db.sanitizeCustomer(customer) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/customer/change-password', (req, res) => {
  try {
    const tok = extractBearerToken(req);
    const payload = verifyToken(tok);
    const { phone, current_password, new_password } = req.body || {};
    const targetPhone = payload?.phone || phone;

    if (!targetPhone) {
      return res.status(400).json({ success: false, error: 'Customer session or mobile number required.' });
    }
    if (!current_password || !new_password) {
      return res.status(400).json({
        success: false,
        error: 'જૂનો અને નવો બંને પાસવર્ડ દાખલ કરો (Current and new password are required).'
      });
    }
    if (String(new_password).trim().length < 4) {
      return res.status(400).json({
        success: false,
        error: 'નવો પાસવર્ડ ઓછામાં ઓછા 4 અક્ષરનો હોવો જોઈએ (New password must be at least 4 characters).'
      });
    }

    const result = db.changeCustomerPassword({
      phone: targetPhone,
      current_password,
      new_password
    });

    if (!result.found) {
      return res.status(404).json({ success: false, error: 'Account not found.' });
    }
    if (!result.validCurrent) {
      return res.status(401).json({
        success: false,
        error: 'હાલનો પાસવર્ડ ખોટો છે (Current password is incorrect).'
      });
    }

    db.logAudit({
      user: result.customer?.name || targetPhone,
      action: 'Customer Changed Password',
      entity_type: 'Customer',
      entity_id: result.customer?.phone || targetPhone
    });

    res.json({
      success: true,
      message: 'તમારો પાસવર્ડ સફળતાપૂર્વક બદલાઈ ગયો છે (Password updated successfully)!',
      customer: result.customer
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==========================================
// 4. UPI PAYMENT & VERIFICATION
// ==========================================
app.get('/api/payment/qr/:orderNumber', async (req, res) => {
  try {
    const order = db.getOrderById(req.params.orderNumber);
    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }
    const qrInfo = await paymentService.generateDynamicQrCode(order.order_number, order.grand_total);
    const deepLinks = paymentService.getMobileUpiLinks(order.order_number, order.grand_total);
    res.json({
      success: true,
      ...qrInfo,
      deepLinks,
      upiId: db.getSettings().upi_id,
      businessName: db.getSettings().business_name
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/payment/claim', (req, res) => {
  const { order_number, utr, screenshot_url, amount } = req.body;
  if (!order_number) {
    return res.status(400).json({ success: false, error: 'Missing order number' });
  }
  const payment = db.claimPayment({ order_number, utr, screenshot_url, amount });
  res.json({ success: true, data: payment });
});

app.get('/api/payments', requireAdmin, (req, res) => {
  res.json({ success: true, data: db.getPayments() });
});

app.post('/api/payment/verify', requireAdmin, (req, res) => {
  const { payment_id, order_number, verified_by, action, rejection_reason } = req.body;
  if (!order_number || !action) {
    return res.status(400).json({ success: false, error: 'Missing order number or action' });
  }
  const result = db.verifyPayment({ payment_id, order_number, verified_by, action, rejection_reason });
  res.json(result);
});

// ==========================================
// 4.1 PAYU INDIA (payu.in) GATEWAY & AUTO-VERIFICATION
// ==========================================
function getRequestBaseUrl(req) {
  const host = req.get('x-forwarded-host') || req.get('host') || 'printshop-pro.vercel.app';
  const protoHeader = req.get('x-forwarded-proto');
  const proto = protoHeader
    ? protoHeader.split(',')[0].trim()
    : host.includes('localhost') || host.startsWith('127.0.0.1')
    ? 'http'
    : 'https';
  return `${proto}://${host}`;
}

function processPayuGatewayPayload(payload = {}) {
  const txnid = String(payload.txnid || payload.merchantTransactionId || '').trim();
  const udf1Order = String(payload.udf1 || '').trim();
  const statusRaw = String(payload.status || '').trim().toLowerCase();
  const mihpayid = String(payload.mihpayid || payload.payuId || '').trim();
  const bankRef = String(payload.bank_ref_num || payload.bankRefNum || '').trim();
  const mode = String(payload.mode || payload.paymentMode || '').trim();
  const amount = Number(payload.amount || 0);
  const errorMsg = String(payload.error_Message || payload.errorMessage || payload.field9 || '').trim();

  const order = (udf1Order && db.getOrderById(udf1Order)) || (txnid && db.getOrderByPayuTxnId(txnid));
  if (!order) {
    return { ok: false, reason: 'Order not found for PayU transaction', orderNumber: udf1Order || '', txnid };
  }

  if (order.payment_status === 'Verified') {
    return {
      ok: true,
      verified: true,
      orderNumber: order.order_number,
      mihpayid: order.payment_id || mihpayid,
      bank_ref_num: order.utr || bankRef,
      mode: order.payment_mode || mode
    };
  }

  const hashOk = paymentService.verifyPayuResponseHash(payload);
  const amountMatches = amount > 0 && Math.abs(amount - Number(order.grand_total)) <= 1;

  if (hashOk && amountMatches && statusRaw === 'success') {
    const rec = db.recordGatewayPayment({
      order_number: order.order_number,
      gateway: 'PayU',
      txnid,
      mihpayid,
      bank_ref_num: bankRef,
      payment_mode: mode || 'Online',
      amount: order.grand_total,
      status: 'Verified'
    });
    return {
      ok: true,
      verified: true,
      orderNumber: order.order_number,
      mihpayid,
      bank_ref_num: bankRef,
      mode,
      record: rec
    };
  }

  const failureReason = !hashOk
    ? 'PayU security hash verification failed'
    : !amountMatches
    ? `Order amount mismatch (₹${amount} vs ₹${order.grand_total})`
    : errorMsg || `Payment ${statusRaw || 'failed'}`;

  db.recordGatewayPayment({
    order_number: order.order_number,
    gateway: 'PayU',
    txnid,
    mihpayid,
    bank_ref_num: bankRef,
    payment_mode: mode || 'Online',
    amount: amount || order.grand_total,
    status: 'Verification Required',
    error_message: failureReason
  });

  return {
    ok: hashOk,
    verified: false,
    orderNumber: order.order_number,
    mihpayid,
    reason: failureReason
  };
}

app.post('/api/payment/payu/initiate', async (req, res) => {
  try {
    const { order_number } = req.body || {};
    if (!order_number) {
      return res.status(400).json({ success: false, error: 'Order number is required.' });
    }
    if (db.isRemotePersistenceEnabled()) {
      await db.syncFromRemote(true);
    }
    const order = db.getOrderById(order_number);
    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found.' });
    }
    if (order.payment_status === 'Verified') {
      return res.status(409).json({ success: false, error: 'This order is already paid and verified.' });
    }

    const payu = db.getPayuConfig();
    if (!payu.configured) {
      return res.status(400).json({ success: false, error: 'PayU gateway credentials are not configured yet.' });
    }
    if (!payu.enabled) {
      return res.status(400).json({ success: false, error: 'PayU payment gateway is currently disabled.' });
    }

    const baseUrl = getRequestBaseUrl(req);
    const payload = payu.oauthConfigured
      ? await paymentService.createPayuPaymentLink({ order, baseUrl })
      : { flow: 'hosted', ...paymentService.buildPayuCheckoutPayload({ order, baseUrl }) };

    if (db.isRemotePersistenceEnabled()) {
      await db.flushRemote();
    }
    res.json({ success: true, data: payload });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// Verify PayU OAuth Payment Link status (used on redirect return & manual re-check)
app.all('/api/payment/payu/verify-link', async (req, res) => {
  try {
    if (db.isRemotePersistenceEnabled()) {
      await db.syncFromRemote(true);
    }
    const src = req.method === 'POST' ? (req.body || {}) : (req.query || {});
    const orderNum = String(src.order_number || src.order || '').trim();
    const order = orderNum
      ? db.getOrderById(orderNum)
      : (src.invoice ? db.getOrderByPayuTxnId(src.invoice) : null);
    const invoiceNumber = String(src.invoice || order?.payu_invoice_number || order?.payu_txnid || '').trim();
    if (!invoiceNumber) {
      return res.status(400).json({ success: false, error: 'PayU invoice reference not found for this order.' });
    }

    const verify = await paymentService.verifyPayuPaymentLink(invoiceNumber);
    const targetOrderNum = order?.order_number || orderNum;

    if (verify.paid && targetOrderNum) {
      const rec = db.recordGatewayPayment({
        order_number: targetOrderNum,
        gateway: 'PayU',
        txnid: invoiceNumber,
        mihpayid: verify.mihpayid || invoiceNumber,
        bank_ref_num: verify.bankRefNum || '',
        payment_mode: verify.paymentMode || 'Online',
        amount: verify.totalAmountPaid || order?.grand_total || 0,
        status: 'Verified'
      });
      if (db.isRemotePersistenceEnabled()) {
        await db.flushRemote();
      }
      return res.json({
        success: true,
        verified: true,
        data: rec,
        order: db.getOrderById(targetOrderNum)
      });
    }

    return res.json({
      success: true,
      verified: false,
      gatewayStatus: verify.status,
      order: targetOrderNum ? db.getOrderById(targetOrderNum) : null,
      message: `Current PayU status: ${verify.status}`
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// Browser return URL (surl / furl) from PayU Checkout
app.all('/api/payment/payu/callback', async (req, res) => {
  try {
    if (db.isRemotePersistenceEnabled()) {
      await db.syncFromRemote(true);
    }
    const payload = req.method === 'POST' ? req.body : req.query;
    const outcome = processPayuGatewayPayload(payload);
    if (db.isRemotePersistenceEnabled()) {
      await db.flushRemote();
    }

    const baseUrl = getRequestBaseUrl(req);
    const params = new URLSearchParams();
    params.set('payu_status', outcome.verified ? 'success' : 'failure');
    if (outcome.orderNumber) params.set('order', outcome.orderNumber);
    if (outcome.mihpayid) params.set('mihpayid', outcome.mihpayid);
    if (!outcome.verified && outcome.reason) params.set('msg', outcome.reason);

    return res.redirect(302, `${baseUrl}/?${params.toString()}`);
  } catch (err) {
    const baseUrl = getRequestBaseUrl(req);
    return res.redirect(302, `${baseUrl}/?payu_status=failure&msg=${encodeURIComponent(err.message || 'Callback error')}`);
  }
});

// Server-to-Server PayU Webhook
app.post('/api/payment/payu/webhook', async (req, res) => {
  try {
    if (db.isRemotePersistenceEnabled()) {
      await db.syncFromRemote(true);
    }
    const body = req.body || {};
    const txnid = String(body.txnid || body.merchantTransactionId || body.invoiceNumber || body.invoice || '').trim();
    const udf1 = String(body.udf1 || body.udf?.udf1 || '').trim();
    const order = (udf1 && db.getOrderById(udf1)) || (txnid && db.getOrderByPayuTxnId(txnid));

    if (order && order.payment_status === 'Verified') {
      return res.json({ success: true, verified: true, order_number: order.order_number });
    }

    const payu = db.getPayuConfig();
    const invoiceRef = String(body.invoiceNumber || body.invoice || order?.payu_invoice_number || txnid || '').trim();
    // In OAuth Payment Links flow (or when Hosted Salt isn't configured), verify directly via PayU OneAPI S2S
    if (payu.oauthConfigured && invoiceRef && (!payu.hostedConfigured || order?.payu_invoice_number || invoiceRef.startsWith('PS'))) {
      const verify = await paymentService.verifyPayuPaymentLink(invoiceRef);
      const targetOrderNum = order?.order_number || udf1;
      if (verify.paid && targetOrderNum) {
        db.recordGatewayPayment({
          order_number: targetOrderNum,
          gateway: 'PayU',
          txnid: invoiceRef,
          mihpayid: verify.mihpayid || String(body.mihpayid || body.paymentId || invoiceRef),
          bank_ref_num: verify.bankRefNum || String(body.bank_ref_num || body.bankRefNum || ''),
          payment_mode: verify.paymentMode || String(body.mode || 'Online'),
          amount: verify.totalAmountPaid || order?.grand_total || 0,
          status: 'Verified'
        });
        if (db.isRemotePersistenceEnabled()) {
          await db.flushRemote();
        }
        return res.json({ success: true, verified: true, order_number: targetOrderNum });
      }
      return res.json({ success: true, verified: false, gatewayStatus: verify.status, order_number: targetOrderNum });
    }

    const outcome = processPayuGatewayPayload(body);
    if (db.isRemotePersistenceEnabled()) {
      await db.flushRemote();
    }
    if (!outcome.ok && outcome.reason === 'PayU security hash verification failed') {
      return res.status(400).json({ success: false, error: outcome.reason });
    }
    return res.json({ success: true, verified: outcome.verified, order_number: outcome.orderNumber });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// Server-to-Server PayU verify_payment API query (for Admin or manual re-check)
app.post('/api/payment/payu/verify-status', async (req, res) => {
  try {
    const { order_number, txnid } = req.body || {};
    const order = order_number ? db.getOrderById(order_number) : db.getOrderByPayuTxnId(txnid);
    const targetTxnId = txnid || order?.payu_invoice_number || order?.payu_txnid;
    if (!targetTxnId) {
      return res.status(400).json({ success: false, error: 'No PayU transaction ID found for this order.' });
    }

    const payu = db.getPayuConfig();
    if (payu.oauthConfigured && (order?.payu_invoice_number || String(targetTxnId).startsWith('PS'))) {
      const verify = await paymentService.verifyPayuPaymentLink(targetTxnId);
      const orderNum = order?.order_number || order_number || '';
      if (verify.paid && orderNum) {
        const record = db.recordGatewayPayment({
          order_number: orderNum,
          gateway: 'PayU',
          txnid: targetTxnId,
          mihpayid: verify.mihpayid || targetTxnId,
          bank_ref_num: verify.bankRefNum || '',
          payment_mode: verify.paymentMode || 'Online',
          amount: verify.totalAmountPaid || order?.grand_total || 0,
          status: 'Verified'
        });
        if (db.isRemotePersistenceEnabled()) await db.flushRemote();
        return res.json({ success: true, verified: true, data: record, order: db.getOrderById(orderNum) });
      }
      return res.json({
        success: true,
        verified: false,
        gatewayStatus: verify.status,
        message: `Current PayU status: ${verify.status}`
      });
    }

    const apiRes = await paymentService.verifyPayuTransactionApi(targetTxnId);
    if (!apiRes.ok || !apiRes.txnDetails) {
      return res.json({ success: false, verified: false, message: 'Transaction not yet confirmed by PayU.' });
    }

    const d = apiRes.txnDetails;
    const isSuccess = String(d.status || '').toLowerCase() === 'success';
    const orderNum = order?.order_number || order_number || '';
    const amountMatches = order ? Math.abs(Number(d.amt || d.amount || 0) - Number(order.grand_total)) <= 1 : true;

    if (isSuccess && amountMatches && orderNum) {
      const record = db.recordGatewayPayment({
        order_number: orderNum,
        gateway: 'PayU',
        txnid: targetTxnId,
        mihpayid: String(d.mihpayid || ''),
        bank_ref_num: String(d.bank_ref_num || ''),
        payment_mode: String(d.mode || 'Online'),
        amount: Number(d.amt || order?.grand_total || 0),
        status: 'Verified'
      });
      if (db.isRemotePersistenceEnabled()) await db.flushRemote();
      return res.json({ success: true, verified: true, data: record, order: db.getOrderById(orderNum) });
    }

    return res.json({
      success: true,
      verified: false,
      gatewayStatus: d.status,
      message: d.error_Message || `Current PayU status: ${d.status}`
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// ==========================================
// 5. PRODUCTION, QC & DISPATCH
// ==========================================
app.get('/api/production/jobs', requireAdmin, (req, res) => {
  res.json({ success: true, data: db.getProductionJobs() });
});

app.patch('/api/production/jobs/:id', requireAdmin, (req, res) => {
  const job = db.updateProductionJob(req.params.id, req.body);
  res.json({ success: true, data: job });
});

app.post('/api/qc', requireAdmin, (req, res) => {
  const record = db.saveQcRecord(req.body);
  // If QC passed, advance order to PACKING / READY TO DISPATCH
  if (req.body.status === 'QC Passed') {
    db.updateOrder(req.body.order_number, { order_status: 'READY TO DISPATCH' });
  }
  db.logAudit({
    user: req.body.inspected_by || 'QC Inspector',
    action: `QC Inspection: ${req.body.status}`,
    entity_type: 'Order',
    entity_id: req.body.order_number,
    new_value: req.body.status
  });
  res.json({ success: true, data: record });
});

app.post('/api/dispatch', requireAdmin, (req, res) => {
  const shipment = db.saveShipment(req.body);
  db.updateOrder(req.body.order_number, {
    order_status: 'DISPATCHED',
    tracking_carrier: req.body.courier,
    tracking_number: req.body.tracking_number,
    tracking_url: req.body.tracking_url
  });
  db.logAudit({
    user: req.body.dispatched_by || 'Dispatch Manager',
    action: 'Dispatched Order',
    entity_type: 'Order',
    entity_id: req.body.order_number,
    new_value: `${req.body.courier} - ${req.body.tracking_number}`
  });
  res.json({ success: true, data: shipment });
});

// ==========================================
// 6. DESIGN PROOFS & CUSTOMER APPROVAL
// ==========================================
app.get('/api/design-proofs/:orderNumber', (req, res) => {
  const proofs = db.getDesignProofs(req.params.orderNumber);
  res.json({ success: true, data: proofs[0] || null });
});

app.post('/api/design-proofs', requireAdmin, (req, res) => {
  const proof = db.saveDesignProof(req.body);
  db.updateOrder(req.body.order_number, { order_status: 'DESIGN APPROVAL' });
  db.logAudit({
    user: req.body.designer || 'Designer',
    action: 'Uploaded Design Proof',
    entity_type: 'Order',
    entity_id: req.body.order_number
  });
  res.json({ success: true, data: proof });
});

app.post('/api/design-proofs/:orderNumber/customer-action', (req, res) => {
  const { action, notes } = req.body; // 'approve' or 'request_changes'
  const orderNumber = req.params.orderNumber;
  const status = action === 'approve' ? 'Approved' : 'Revision Requested';
  const orderStatus = action === 'approve' ? 'PRODUCTION' : 'DESIGN REQUIRED';

  const proof = db.saveDesignProof({
    order_number: orderNumber,
    customer_status: status,
    customer_notes: notes,
    revision_count: action === 'request_changes' ? (proof?.revision_count || 1) + 1 : 1
  });

  db.updateOrder(orderNumber, { order_status: orderStatus });
  db.logAudit({
    user: 'Customer',
    action: `Customer ${action === 'approve' ? 'Approved Proof' : 'Requested Revisions'}`,
    entity_type: 'Order',
    entity_id: orderNumber,
    new_value: notes
  });

  res.json({ success: true, data: proof, orderStatus });
});

// ==========================================
// 7. AI PRODUCT LISTING GENERATOR
// ==========================================
app.post('/api/ai/generate-listing', requireAdmin, async (req, res) => {
  try {
    const listing = await aiService.generateListing(req.body);
    res.json({ success: true, data: listing });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==========================================
// 8. CATALOG AUTO-SYNC
// ==========================================
app.get('/api/catalog/status', requireAdmin, (req, res) => {
  res.json({ success: true, data: catalogSync.getSyncStatus() });
});

app.post('/api/catalog/sync', requireAdmin, async (req, res) => {
  try {
    const customPath = req.body.custom_path || null;
    const result = await catalogSync.syncCatalog(customPath);
    res.json(result);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==========================================
// 9. SETTINGS, REPORTS & AUDIT LOGS
// ==========================================
app.get('/api/settings', (req, res) => {
  const isAdmin = Boolean(getAuthenticatedAdmin(req));
  res.json({
    success: true,
    data: isAdmin ? db.getAdminSettingsSafe() : db.getPublicSettings()
  });
});

app.put('/api/settings', requireAdmin, (req, res) => {
  const safeUpdates = { ...(req.body || {}) };
  delete safeUpdates.admin_password_hash;
  delete safeUpdates.admin_password_salt;
  delete safeUpdates.auth_secret;
  delete safeUpdates.admin_pin;
  const updated = db.updateSettings(safeUpdates);
  db.logAudit({
    user: req.adminUser?.email || 'Studio Admin',
    action: 'Updated Store Settings',
    entity_type: 'Settings',
    entity_id: 'Store',
    new_value: JSON.stringify(Object.keys(safeUpdates))
  });
  res.json({ success: true, data: db.getAdminSettingsSafe() });
});

// ==========================================
// 9.1 COMMERCIAL SHEET PRINTING PRICING & SERVICES CONFIG
// ==========================================
app.get('/api/printing-config', (req, res) => {
  res.json({ success: true, data: db.getPrintingConfig() });
});

app.put('/api/printing-config', requireAdmin, (req, res) => {
  try {
    const updated = db.savePrintingConfig(req.body || {});
    db.logAudit({
      user: req.adminUser?.email || 'Studio Admin',
      action: 'Updated Commercial Sheet Printing Rates & Services',
      entity_type: 'PrintingConfig',
      entity_id: 'COMMERCIAL_SHEET_PRINTING',
      new_value: `${updated.mediaList?.length || 0} media, ${(updated.extraServices || []).length} extra services`
    });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==========================================
// 9.2 DATABASE PERSISTENCE DIAGNOSTICS
// ==========================================
app.get('/api/admin/persistence-status', requireAdmin, (req, res) => {
  res.json({ success: true, data: db.getPersistenceStatus() });
});

app.post('/api/settings/test-drive', requireAdmin, async (req, res) => {
  const { script_url } = req.body;
  if (!script_url) {
    return res.status(400).json({ success: false, error: 'Google Apps Script URL દાખલ કરવી જરૂરી છે (Script URL required)' });
  }

  try {
    const response = await fetch(script_url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'ping',
        order_number: 'CRQ-TEST-0001',
        customer_name: 'Studio Test Connection',
        timestamp: new Date().toISOString()
      }),
      signal: AbortSignal.timeout(8000)
    });

    const text = await response.text();
    let json = null;
    try { json = JSON.parse(text); } catch (e) {}

    // Check if Google returned an error page
    if (text.includes('Page not found') || text.includes('unable to open the file') || response.status === 404) {
      return res.status(400).json({
        success: false,
        error: 'ગૂગલ સ્ક્રિપ્ટ લિંક અમાન્ય અથવા 404 છે. કૃપા કરીને સ્ક્રિપ્ટ Web App તરીકે ડિપ્લોય કરો (Access: Anyone).'
      });
    }

    if (response.ok || response.status === 200 || (json && json.status === 'ok')) {
      return res.json({
        success: true,
        message: 'Google Apps Script સાથે સફળતાપૂર્વક કનેક્શન થઈ ગયું છે!',
        details: json || { status: 'ok' }
      });
    }

    return res.json({
      success: true,
      message: 'Google Apps Script કનેક્ટ થયેલ છે.',
      details: text.slice(0, 150)
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: `કનેક્શન નિષ્ફળ: ${err.message}`
    });
  }
});

app.get('/api/audit-logs', requireAdmin, (req, res) => {
  res.json({ success: true, data: db.getAuditLogs() });
});

app.get('/api/reports/summary', requireAdmin, (req, res) => {
  const orders = db.getOrders();
  const totalRevenue = orders.reduce((sum, o) => sum + (o.grand_total || 0), 0);
  const paidOrders = orders.filter(o => o.payment_status === 'Verified');
  const paidRevenue = paidOrders.reduce((sum, o) => sum + (o.grand_total || 0), 0);

  // Profit calculation metrics
  let totalMaterialCost = 0;
  let totalPrintCost = 0;
  let totalLaborCost = 0;
  let totalPackagingCost = 0;
  let totalShippingCost = 0;

  orders.forEach(o => {
    (o.items || []).forEach(item => {
      const prod = db.getProductById(item.sku || item.product_id);
      if (prod && prod.costs) {
        totalMaterialCost += (prod.costs.material_cost || 0) * (item.quantity || 1);
        totalPrintCost += (prod.costs.print_cost || 0) * (item.quantity || 1);
        totalLaborCost += (prod.costs.labor_cost || 0) * (item.quantity || 1);
        totalPackagingCost += (prod.costs.packaging_cost || 0) * (item.quantity || 1);
        totalShippingCost += (prod.costs.shipping_cost || 0) * (item.quantity || 1);
      }
    });
  });

  const totalCost = totalMaterialCost + totalPrintCost + totalLaborCost + totalPackagingCost + totalShippingCost;
  const grossProfit = totalRevenue - totalCost;
  const profitMargin = totalRevenue > 0 ? Math.round((grossProfit / totalRevenue) * 100) : 0;

  res.json({
    success: true,
    data: {
      total_orders: orders.length,
      total_revenue: totalRevenue,
      paid_revenue: paidRevenue,
      pending_orders: orders.filter(o => o.order_status === 'NEW' || o.order_status === 'PAYMENT PENDING').length,
      production_orders: orders.filter(o => o.order_status === 'PRODUCTION').length,
      ready_dispatch_orders: orders.filter(o => o.order_status === 'READY TO DISPATCH').length,
      dispatched_orders: orders.filter(o => o.order_status === 'DISPATCHED' || o.order_status === 'DELIVERED').length,
      cost_breakdown: {
        material_cost: totalMaterialCost,
        print_cost: totalPrintCost,
        labor_cost: totalLaborCost,
        packaging_cost: totalPackagingCost,
        shipping_cost: totalShippingCost,
        total_cost: totalCost
      },
      profit: {
        gross_profit: grossProfit,
        profit_margin_percent: profitMargin
      }
    }
  });
});

// ==========================================
// Dynamic Open Graph HTML Renderer for Social Sharing (WhatsApp, Facebook, Twitter, iMessage)
// ==========================================
function renderProductShareHtml(req, res, targetSku) {
  let sku = targetSku || req.params?.sku || req.query?.sku || req.query?.product || req.query?.p;
  if (!sku) {
    const rawUrl = req.url || '';
    const m = rawUrl.match(/\/(?:p|product|share)\/([^?\/]+)/i);
    if (m) sku = decodeURIComponent(m[1]);
  }

  const host = req.get('x-forwarded-host') || req.get('host') || 'printshop-pro.vercel.app';
  const proto = req.get('x-forwarded-proto') || 'https';
  const baseUrl = `${proto}://${host}`;

  let product = null;
  if (sku) {
    const needle = String(sku).trim().toLowerCase();
    const allProducts = db.getProducts();
    product = allProducts.find(p =>
      p.sku?.toLowerCase() === needle ||
      p.id?.toLowerCase() === needle ||
      p.category_slug?.toLowerCase() === needle ||
      (p.name && p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').includes(needle.replace(/[^a-z0-9]+/g, '-')))
    );
  }

  let title = 'Akshar PrintShop Pro — Commercial Digital Printing & Finishing';
  let description = 'Akshar PrintShop Pro — High-Speed Commercial Digital Printing, 12x18 & 13x19 Sheets, Stickers, Visiting Cards, Flyers & Finishing.';
  let imageUrl = `${baseUrl}/og-banner.jpg`;
  let canonicalUrl = baseUrl;

  if (product) {
    title = `${product.name} — Akshar PrintShop Pro`;
    description = `Starting at ₹${product.selling_price.toLocaleString('en-IN')}. Customise sizes, archival finishes & upload your photos online at Akshar PrintShop Pro.`;

    if (product.sku === 'PERSONALIZED_PRINT_SERVICE') {
      imageUrl = `${baseUrl}/og-banner.jpg`;
    } else if (product.images && product.images.length > 0) {
      const img = product.images[0];
      if (img.startsWith('http://') || img.startsWith('https://')) {
        imageUrl = img;
      } else {
        const cleanPath = img.startsWith('/') ? img : `/${img}`;
        imageUrl = `${baseUrl}${cleanPath}`;
      }
    }
    canonicalUrl = `${baseUrl}/p/${encodeURIComponent(product.sku)}`;
  }

  // Ensure absolute image URL has properly encoded characters for WhatsApp
  try {
    const u = new URL(imageUrl);
    u.pathname = u.pathname.split('/').map(seg => encodeURIComponent(decodeURIComponent(seg))).join('/');
    imageUrl = u.toString();
  } catch (e) {
    imageUrl = imageUrl.replace(/ /g, '%20');
  }

  // Find index.html or template.html
  let html = '';
  const candidatePaths = [
    path.join(__dirname, 'template.html'),
    path.join(__dirname, '..', 'dist', 'index.html'),
    path.join(process.cwd(), 'dist', 'index.html'),
    path.join(__dirname, '..', 'index.html'),
    path.join(process.cwd(), 'index.html')
  ];

  for (const cand of candidatePaths) {
    try {
      if (fs.existsSync(cand) && fs.statSync(cand).isFile()) {
        html = fs.readFileSync(cand, 'utf8');
        if (html && html.includes('<!DOCTYPE html>')) break;
      }
    } catch (e) {}
  }

  if (!html) {
    return res.status(200).send(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8"/>
  <title>${title}</title>
  <meta property="og:title" content="${title}"/>
  <meta property="og:image" content="${imageUrl}"/>
  <meta property="og:description" content="${description}"/>
  <meta http-equiv="refresh" content="0;url=${canonicalUrl}"/>
</head>
<body>Redirecting to Akshar PrintShop Pro...</body>
</html>`);
  }

  // Replace title & metadata
  html = html.replace(/<title>.*?<\/title>/i, `<title>${title}</title>`);
  html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${canonicalUrl}" />`);
  html = html.replace(/<meta\s+name=["']description["'][^>]*>/i, `<meta name="description" content="${description}" />`);
  html = html.replace(/<meta\s+property=["']og:url["'][^>]*>/i, `<meta property="og:url" content="${canonicalUrl}" />`);
  html = html.replace(/<meta\s+property=["']og:title["'][^>]*>/i, `<meta property="og:title" content="${title}" />`);
  html = html.replace(/<meta\s+property=["']og:description["'][^>]*>/i, `<meta property="og:description" content="${description}" />`);

  // Open Graph Image Block for WhatsApp / Facebook / Twitter
  const ogImageBlock = `
    <meta property="og:image" content="${imageUrl}" />
    <meta property="og:image:url" content="${imageUrl}" />
    <meta property="og:image:secure_url" content="${imageUrl}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:alt" content="${product ? product.name : 'Akshar PrintShop Pro'}" />
    <meta itemprop="image" content="${imageUrl}" />
    <link rel="image_src" href="${imageUrl}" />`;

  // Clean up any existing Open Graph image tags to prevent conflicts
  html = html.replace(/<meta\s+property=["']og:image:url["'][^>]*>/gi, '');
  html = html.replace(/<meta\s+property=["']og:image:secure_url["'][^>]*>/gi, '');
  html = html.replace(/<meta\s+property=["']og:image:type["'][^>]*>/gi, '');
  html = html.replace(/<meta\s+property=["']og:image:width["'][^>]*>/gi, '');
  html = html.replace(/<meta\s+property=["']og:image:height["'][^>]*>/gi, '');
  html = html.replace(/<meta\s+property=["']og:image:alt["'][^>]*>/gi, '');
  html = html.replace(/<meta\s+itemprop=["']image["'][^>]*>/gi, '');
  html = html.replace(/<link\s+rel=["']image_src["'][^>]*>/gi, '');
  html = html.replace(/<meta\s+property=["']og:image["'][^>]*>/gi, ogImageBlock.trim());

  // Twitter cards
  html = html.replace(/<meta\s+name=["']twitter:title["'][^>]*>/i, `<meta name="twitter:title" content="${title}" />`);
  html = html.replace(/<meta\s+name=["']twitter:description["'][^>]*>/i, `<meta name="twitter:description" content="${description}" />`);
  html = html.replace(/<meta\s+name=["']twitter:image["'][^>]*>/i, `<meta name="twitter:image" content="${imageUrl}" />`);
  html = html.replace(/<meta\s+name=["']twitter:url["'][^>]*>/i, `<meta name="twitter:url" content="${canonicalUrl}" />`);

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  return res.send(html);
}

// Product share routes for WhatsApp / Facebook / Twitter and direct visits
app.get(['/p/:sku', '/product/:sku', '/share/:sku', '/api/share', '/api/share/:sku'], (req, res) => {
  return renderProductShareHtml(req, res);
});

// Also support root request or api/index with query parameters (e.g. ?product=... or ?p=...)
app.get(['/', '/api/index.js', '/api/index'], (req, res, next) => {
  if (req.query?.product || req.query?.p || req.query?.sku) {
    return renderProductShareHtml(req, res);
  }
  next();
});

// Serve production frontend if built
const distPath = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.use((req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads') || req.path.startsWith('/catalog-images')) {
      return next();
    }
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

// Export app for Vercel serverless functions
module.exports = app;

if (!process.env.VERCEL && require.main === module) {
  app.listen(PORT, async () => {
    console.log(`=======================================================`);
    console.log(`  🖨️ AKSHAR PRINTSHOP PRO SERVER RUNNING ON PORT ${PORT} `);
    console.log(`  Brand: Akshar PrintShop Pro | UPI: aksharstudio-2@okicici `);
    console.log(`=======================================================`);

    // Initial catalog sync and start real-time directory watcher
    try {
      console.log('[Server] 🔄 Running initial catalog synchronization...');
      await catalogSync.syncCatalog();
      console.log('[Server] ⚡ Initializing real-time catalog folder watcher...');
      catalogSync.startAutoWatcher();
    } catch (err) {
      console.warn('[Server] Error during initial catalog sync / watcher setup:', err.message);
    }
  });
}

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const net = require('net');
const tls = require('tls');

function sendRedisUrlCommand(redisUrlStr, cmdArgs) {
  return new Promise((resolve, reject) => {
    let parsed;
    try {
      parsed = new URL(redisUrlStr);
    } catch (e) {
      return reject(e);
    }

    const isTls = parsed.protocol === 'rediss:';
    const host = parsed.hostname;
    const port = Number(parsed.port) || 6379;
    const password = parsed.password ? decodeURIComponent(parsed.password) : '';
    const username = parsed.username ? decodeURIComponent(parsed.username) : '';

    const encodeCmd = (args) => {
      const parts = [`*${args.length}\r\n`];
      for (const a of args) {
        const buf = Buffer.from(String(a), 'utf8');
        parts.push(`$${buf.length}\r\n`);
        parts.push(buf);
        parts.push('\r\n');
      }
      return Buffer.concat(parts.map(p => (Buffer.isBuffer(p) ? p : Buffer.from(p, 'utf8'))));
    };

    const socket = isTls
      ? tls.connect({ host, port, servername: host })
      : net.connect({ host, port });

    socket.setTimeout(5000);
    let buffer = Buffer.alloc(0);
    const replies = [];
    const commands = [];
    if (password) {
      commands.push(username && username !== 'default' ? ['AUTH', username, password] : ['AUTH', password]);
    }
    commands.push(cmdArgs);

    const parseReplies = () => {
      while (buffer.length > 0) {
        const prefix = String.fromCharCode(buffer[0]);
        const lineEnd = buffer.indexOf('\r\n');
        if (lineEnd === -1) break;

        if (prefix === '+' || prefix === '-' || prefix === ':') {
          const line = buffer.slice(1, lineEnd).toString('utf8');
          buffer = buffer.slice(lineEnd + 2);
          replies.push(prefix === '-' ? new Error(line) : line);
        } else if (prefix === '$') {
          const len = parseInt(buffer.slice(1, lineEnd).toString('utf8'), 10);
          if (len === -1) {
            buffer = buffer.slice(lineEnd + 2);
            replies.push(null);
          } else {
            const totalNeeded = lineEnd + 2 + len + 2;
            if (buffer.length < totalNeeded) break;
            const val = buffer.slice(lineEnd + 2, lineEnd + 2 + len).toString('utf8');
            buffer = buffer.slice(totalNeeded);
            replies.push(val);
          }
        } else {
          buffer = buffer.slice(lineEnd + 2);
          replies.push(null);
        }
      }
    };

    const finish = (err, resVal) => {
      try { socket.destroy(); } catch {}
      if (err) reject(err);
      else resolve(resVal);
    };

    socket.on('connect', () => {
      for (const c of commands) {
        socket.write(encodeCmd(c));
      }
    });

    socket.on('data', (chunk) => {
      buffer = Buffer.concat([buffer, chunk]);
      parseReplies();
      if (replies.length >= commands.length) {
        const last = replies[replies.length - 1];
        if (last instanceof Error) return finish(last);
        finish(null, last);
      }
    });

    socket.on('timeout', () => finish(new Error('Redis TCP connection timed out')));
    socket.on('error', (err) => finish(err));
  });
}

const BUNDLED_DB_FILE = path.join(__dirname, 'data', 'printshop.json');
const DB_FILE = process.env.VERCEL
  ? path.join('/tmp', 'printshop.json')
  : BUNDLED_DB_FILE;

function hashSecret(secret, salt = null) {
  const actualSalt = salt || crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(secret), actualSalt, 32).toString('hex');
  return { hash, salt: actualSalt };
}

function verifySecret(secret, expectedHash, salt) {
  if (!secret || !expectedHash || !salt) return false;
  try {
    const derived = crypto.scryptSync(String(secret), salt, 32);
    const expected = Buffer.from(expectedHash, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

// Default initial state
const INITIAL_SETTINGS = {
  business_name: "Akshar PrintShop Pro",
  brand_title: "Akshar PrintShop Pro",
  tagline: "Commercial Digital Printing & Precision Finishing",
  upi_id: "aksharstudio-2@okicici",
  whatsapp_number: "919016671446",
  script_url: "https://script.google.com/macros/s/AKfycbzRwtwNObuYTQXaZA9sOQW8mfArrfosgT2TqoK-s5w8FtYNYwDl6ZaeauhRD_Nz2cF_/exec",
  admin_emails: ["admin@phototoolsai.com", "hitesh@phototoolsai.com", "pixartware@gmail.com"],

  gst_rate: 18,
  shipping_fee: 70,
  free_shipping_threshold: 1000,
  order_prefix: "APP",
  catalog_source_path: "/Volumes/STUDIO/AKSHAR/AKSHAR 1TB/AKSHAR SALES/|| Akshar PrintShop Pro",
  sync_status: {
    connected: true,
    last_sync: new Date().toISOString(),
    products_found: 10,
    new_products: 1,
    updated_products: 15,
    removed_products: 2,
    images_count: 1436
  },
  printing_config: null
};

const DEFAULT_PRINTING_CONFIG = {
  fullCutCreasingPrice: 10,
  fullCutCreasingLabel: "Full Cut & Creasing / Scoring",
  fullCutCreasingDesc: "Machine guillotine trim to final dimensions and mechanical fold scoring for invitations, brochures, and cards.",
  fullCutCreasingActive: true,
  extraServices: [
    {
      id: "svc-center-pinning-booklet",
      name: "Center Pinning & Booklet",
      description: "Saddle-stitch center wire pinning & folding per page / booklet qty.",
      price: 11,
      pricingMode: "per_qty",
      active: true,
      badgeColor: "indigo"
    },
    {
      id: "svc-paper-border-cut",
      name: "Paper Cutting — Sheet Border Cut (4 Sides)",
      description: "Precision 4-side full border trim on commercial paper cutting machine.",
      price: 30,
      pricingMode: "per_order",
      active: true,
      badgeColor: "blue"
    },
    {
      id: "svc-paper-sheet-pieces",
      name: "Paper Cutting — Sheet Pieces (1 to 8 pcs)",
      description: "Machine cutting of printed sheets into 1 to 8 finished pieces per sheet.",
      price: 50,
      pricingMode: "per_order",
      active: true,
      badgeColor: "orange"
    }
  ],
  mediaList: [
    {
      media: "350 Gsm",
      tagline: "Ultra heavyweight rigid cardstock",
      desc: "Premium luxury cardstock for high-end business cards, invitation cards, luxury wedding stationery, and packaging.",
      active: true,
      sizes: [
        { name: "12x18 (Single)", lamination: 4.5, cutting: null, baseCost: 14 },
        { name: "12x18 (Both side)", lamination: 6, cutting: null, baseCost: 17 },
        { name: "13x19 (Single)", lamination: 4.75, cutting: null, baseCost: 15 },
        { name: "13x19 (Both side)", lamination: 6.5, cutting: null, baseCost: 18 }
      ]
    },
    {
      media: "300 Gsm",
      tagline: "Heavyweight premium cardstock (Most Popular)",
      desc: "Sturdy cardstock with exceptional ink holdout. Ideal for certificate prints, greeting cards, product tags, and menus.",
      active: true,
      sizes: [
        { name: "12x18 (Single)", lamination: 4.5, cutting: null, baseCost: 13 },
        { name: "12x18 (Both side)", lamination: 6, cutting: null, baseCost: 16 },
        { name: "13x19 (Single)", lamination: 4.75, cutting: null, baseCost: 14 },
        { name: "13x19 (Both side)", lamination: 6.5, cutting: null, baseCost: 17 }
      ]
    },
    {
      media: "250 Gsm",
      tagline: "Medium-heavy flexible cardstock",
      desc: "Versatile medium cardstock perfect for photobook covers, corporate folders, flyers, and table tent cards.",
      active: true,
      sizes: [
        { name: "12x18 (Single)", lamination: 4.5, cutting: null, baseCost: 12 },
        { name: "12x18 (Both side)", lamination: 6, cutting: null, baseCost: 15 },
        { name: "13x19 (Single)", lamination: 4.75, cutting: null, baseCost: 13 },
        { name: "13x19 (Both side)", lamination: 6.5, cutting: null, baseCost: 16 }
      ]
    },
    {
      media: "210 Gsm",
      tagline: "Standard cardstock for promotional print",
      desc: "Economical sturdy paper for promotional handouts, brochures, book divider pages, and event programs.",
      active: true,
      sizes: [
        { name: "12x18 (Single)", lamination: 4.5, cutting: null, baseCost: 11.5 },
        { name: "12x18 (Both side)", lamination: 6, cutting: null, baseCost: 14 },
        { name: "13x19 (Single)", lamination: 4.75, cutting: null, baseCost: 12 },
        { name: "13x19 (Both side)", lamination: 6.5, cutting: null, baseCost: 15 }
      ]
    },
    {
      media: "170 Gsm",
      tagline: "Smooth coated art paper",
      desc: "High-resolution smooth art paper for art catalog inners, photo posters, and premium marketing brochures.",
      active: true,
      sizes: [
        { name: "12x18 (Single)", lamination: 4.5, cutting: null, baseCost: 11 },
        { name: "12x18 (Both side)", lamination: 6, cutting: null, baseCost: 14 },
        { name: "13x19 (Single)", lamination: 4.75, cutting: null, baseCost: 12 },
        { name: "13x19 (Both side)", lamination: 6.5, cutting: null, baseCost: 15 }
      ]
    },
    {
      media: "100 /130 Gsm",
      tagline: "Lightweight commercial bond & flyers",
      desc: "Crisp white stationery paper for bulk corporate invoices, letterheads, instruction pamphlets, and manuals.",
      active: true,
      sizes: [
        { name: "12x18 (Single)", lamination: 4.5, cutting: null, baseCost: 10 },
        { name: "12x18 (Both side)", lamination: 6, cutting: null, baseCost: 13 },
        { name: "13x19 (Single)", lamination: 4.75, cutting: null, baseCost: 11 },
        { name: "13x19 (Both side)", lamination: 6.5, cutting: null, baseCost: 14 }
      ]
    },
    {
      media: "Sticker Sheet",
      tagline: "Self-adhesive paper & vinyl with Lamination & Half Cut",
      desc: "High-tack self-adhesive label stock with optional Thermal Lamination and CNC kiss-cut / half-cut for round, square, or custom shapes.",
      active: true,
      sizes: [
        { name: "12x18 (Single)", lamination: 4.5, cutting: 8, baseCost: 13 },
        { name: "13x19 (Single)", lamination: 4.75, cutting: 8, baseCost: 16 }
      ]
    },
    {
      media: "OPEQUE / TRANSPRENT",
      tagline: "Specialty synthetic non-tear film with optional Half Cut",
      desc: "Waterproof synthetic polymer film in Opaque White or Crystal Clear with optional Half Cut. Perfect for boutique jars, beverage labels, and overlays.",
      active: true,
      sizes: [
        { name: "12x18 (Single)", lamination: null, cutting: 8, baseCost: 17 },
        { name: "13x19 (Single)", lamination: null, cutting: 8, baseCost: 20 }
      ]
    },
    {
      media: "A3 Letter Head",
      tagline: "Executive bond paper",
      desc: "Premium bond sheet specially calibrated for corporate stationery, official contracts, certificates, and header documents.",
      active: true,
      sizes: [
        { name: "A3 (Single)", lamination: null, cutting: null, baseCost: 9.5 }
      ]
    },
    {
      media: "PARTY PAPER PRINTING",
      tagline: "Customer Paper Supply • Optional Thermal Lamination",
      desc: "Customer-supplied party paper printing with optional Thermal Lamination. Optimized for birthday decorations, welcome signage, and photo banners.",
      active: true,
      sizes: [
        { name: "13*19 (Single)", lamination: 4.75, cutting: null, baseCost: 9 }
      ]
    }
  ]
};

const INITIAL_CATEGORIES = [
  {
    "id": "commercial-printing",
    "name": "Commercial Printing",
    "slug": "commercial-printing",
    "description": "High-speed digital printing on 12x18 & 13x19 sheets across 100 to 350 GSM papers.",
    "icon": "Printer",
    "subcategories": [
      {
        "id": "sheet-printing",
        "name": "Sheet Printing",
        "slug": "sheet-printing"
      },
      {
        "id": "flyers-leaflets",
        "name": "Flyers & Leaflets",
        "slug": "flyers-leaflets"
      },
      {
        "id": "brochures",
        "name": "Brochures",
        "slug": "brochures"
      },
      {
        "id": "posters",
        "name": "Posters",
        "slug": "posters"
      },
      {
        "id": "magazines-books",
        "name": "Magazines & Booklets",
        "slug": "magazines-books"
      }
    ]
  },
  {
    "id": "stickers-labels",
    "name": "Stickers & Labels",
    "slug": "stickers-labels",
    "description": "Precision computer half-cut sticker sheets, vinyl, opaque & transparent prints.",
    "icon": "Sparkles",
    "subcategories": [
      {
        "id": "sticker-sheets",
        "name": "Sticker Sheets (Half Cut)",
        "slug": "sticker-sheets"
      },
      {
        "id": "vinyl-stickers",
        "name": "Vinyl & Waterproof Stickers",
        "slug": "vinyl-stickers"
      },
      {
        "id": "opaque-transparent",
        "name": "Opaque & Transparent Sheets",
        "slug": "opaque-transparent"
      },
      {
        "id": "product-labels",
        "name": "Product & Packaging Labels",
        "slug": "product-labels"
      }
    ]
  },
  {
    "id": "business-stationery",
    "name": "Business Stationery",
    "slug": "business-stationery",
    "description": "Executive visiting cards, letterheads, certificates, envelopes & branded stationery.",
    "icon": "FileText",
    "subcategories": [
      {
        "id": "visiting-cards",
        "name": "Visiting Cards",
        "slug": "visiting-cards"
      },
      {
        "id": "letterheads",
        "name": "A3 & A4 Letterheads",
        "slug": "letterheads"
      },
      {
        "id": "certificates",
        "name": "Certificates",
        "slug": "certificates"
      },
      {
        "id": "envelopes",
        "name": "Envelopes & Folders",
        "slug": "envelopes"
      }
    ]
  },
  {
    "id": "party-specialty",
    "name": "Event & Party Printing",
    "slug": "party-specialty",
    "description": "Party paper printing, custom cutouts, photo backdrops & festival banners.",
    "icon": "Calendar",
    "subcategories": [
      {
        "id": "party-paper",
        "name": "Party Paper Printing",
        "slug": "party-paper"
      },
      {
        "id": "cutouts-props",
        "name": "Party Cutouts & Props",
        "slug": "cutouts-props"
      },
      {
        "id": "photo-prints",
        "name": "Custom Photo Prints",
        "slug": "photo-prints"
      }
    ]
  }
];

const INITIAL_PRODUCTS = [
  {
    "id": "PERSONALIZED_PRINT_SERVICE",
    "sku": "APP_PRINT_SERVICE",
    "name": "Personalized Commercial Print Service",
    "category": "Commercial Printing",
    "category_slug": "commercial-printing",
    "subcategory": "Sheet Printing",
    "subcategory_slug": "sheet-printing",
    "short_description": "High-speed commercial 12x18 & 13x19 sheet digital printing, 100-350 GSM papers, sticker sheets, thermal lamination & precision half-cut.",
    "full_description": "Studio-grade commercial digital printing designed for rapid turnarounds and impeccable sharpness. Choose from 100 GSM, 130 GSM, 170 GSM, 210 GSM, 250 GSM, 300 GSM, and 350 GSM art papers/boards, specialty Gloss/Matte Sticker sheets, and Opaque/Transparent Vinyl films. Configure single or both-side gloss/matte thermal lamination and precision computer half-cut kiss cutting. Upload print-ready files (ZIP, RAR, CDR, PSD, AI, PDF, JPG, PNG) and calculate multi-item costs in real-time.",
    "material": "Art Card / Sticker / Vinyl Substrates",
    "default_size": "12 × 18 inch",
    "width": "12",
    "height": "18",
    "thickness": "0.5 mm",
    "weight": "0.05 kg",
    "base_price": 9,
    "selling_price": 9,
    "mrp": 15,
    "discount": 40,
    "tax": 18,
    "stock": 9999,
    "production_time": "Same Day / 24 Hours",
    "tags": [
      "Sheet Printing",
      "Digital Printing",
      "12x18",
      "13x19",
      "Sticker Sheet",
      "Lamination",
      "Commercial"
    ],
    "keywords": [
      "12x18 digital printing",
      "13x19 print",
      "sticker printing",
      "commercial print shop",
      "lamination",
      "half cut stickers"
    ],
    "images": [
      "/catalog-images/00.%20Personalized%20Print%20Service/01%20Custom%20Printing%20Showcase_%20Flyers%2C%20Cards%20%26%20Stickers-5.jpg",
      "/catalog-images/00.%20Personalized%20Print%20Service/01%20Personalised%20Print%20Services%20Infographic%20Grid.jpg",
      "/catalog-images/00.%20Personalized%20Print%20Service/01%20Personalized%20Print%20Service%20Showcase-1.jpg",
      "/catalog-images/00.%20Personalized%20Print%20Service/01%20Personalized%20Prints%2C%20Stickers%20%26%20Packaging.jpg",
      "/catalog-images/00.%20Personalized%20Print%20Service/02%20Print%20Sheet%20Size%20Comparison-3.jpg",
      "/catalog-images/00.%20Personalized%20Print%20Service/03%20Premium%20Media%20%26%20Sticker%20Guide.jpg",
      "/catalog-images/00.%20Personalized%20Print%20Service/04%20Premium%20Lamination%20Finish%20Options.jpg",
      "/catalog-images/00.%20Personalized%20Print%20Service/05%20Custom%20Floral%20Packaging%20Solutions.jpg",
      "/catalog-images/00.%20Personalized%20Print%20Service/06%20Precision%20Cutting%20Services%20Infographic.jpg",
      "/catalog-images/00.%20Personalized%20Print%20Service/Custom%20Paper%20Prints%20Showcase%20(1).jpg"
    ],
    "customization_available": true,
    "requires_photo": true,
    "required_photos_count": 1,
    "custom_text_allowed": true,
    "active": true,
    "featured": true,
    "new_product": true,
    "best_seller": true,
    "costs": {
      "material_cost": 4,
      "print_cost": 3,
      "labor_cost": 1,
      "packaging_cost": 1,
      "shipping_cost": 0
    },
    "custom_options": {
      "sizes": [
        {
          "name": "12 × 18 inch (Single Side)",
          "price_adj": 0,
          "default": true
        },
        {
          "name": "12 × 18 inch (Both Side)",
          "price_adj": 3
        },
        {
          "name": "13 × 19 inch (Single Side)",
          "price_adj": 1
        },
        {
          "name": "13 × 19 inch (Both Side)",
          "price_adj": 4
        },
        {
          "name": "A3 Single Side",
          "price_adj": 0.5
        }
      ],
      "materials": [
        {
          "name": "300 GSM Premium Art Card",
          "price_adj": 0,
          "default": true
        },
        {
          "name": "350 GSM Heavy Board",
          "price_adj": 1
        },
        {
          "name": "250 GSM Art Card",
          "price_adj": -1
        },
        {
          "name": "210 GSM Art Paper",
          "price_adj": -1.5
        },
        {
          "name": "170 GSM Art Paper",
          "price_adj": -2
        },
        {
          "name": "130 GSM Paper",
          "price_adj": -3
        },
        {
          "name": "Self-Adhesive Sticker Sheet",
          "price_adj": 0
        },
        {
          "name": "Opaque / Transparent Film",
          "price_adj": 4
        }
      ],
      "finishes": [
        {
          "name": "Without Lamination (Natural)",
          "price_adj": 0,
          "default": true
        },
        {
          "name": "Thermal Gloss Lamination",
          "price_adj": 4.5
        },
        {
          "name": "Thermal Matte Lamination",
          "price_adj": 4.5
        },
        {
          "name": "Both Side Gloss Lamination",
          "price_adj": 6
        },
        {
          "name": "Both Side Matte Lamination",
          "price_adj": 6
        }
      ],
      "frames": [],
      "quantity_tiers": [
        {
          "min": 1,
          "max": 24,
          "discount_percent": 0
        },
        {
          "min": 25,
          "max": 99,
          "discount_percent": 5
        },
        {
          "min": 100,
          "max": 499,
          "discount_percent": 10
        },
        {
          "min": 500,
          "max": 9999,
          "discount_percent": 20
        }
      ],
      "extras": [
        {
          "id": "half_cut",
          "name": "Computer Half-Cut Kiss Cutting (Per Sheet)",
          "price_adj": 8
        },
        {
          "id": "full_cut",
          "name": "Guillotine Precision Trimming",
          "price_adj": 2
        }
      ]
    },
    "seo": {
      "title": "Personalized Commercial Print Service | Akshar PrintShop Pro",
      "meta_description": "Order professional 12x18 & 13x19 sheet digital printing, 100-350 GSM papers, sticker sheets, thermal lamination & half-cut.",
      "keywords": "12x18 printing, 13x19 printing, digital print shop, stickers, lamination",
      "slug": "personalized-print-service"
    }
  }
];

const INITIAL_ORDERS = [];

class Database {
  constructor() {
    this.data = {
      settings: INITIAL_SETTINGS,
      categories: INITIAL_CATEGORIES,
      products: INITIAL_PRODUCTS,
      orders: INITIAL_ORDERS,
      payments: [],
      production_jobs: [],
      qc_records: [],
      shipments: [],
      design_proofs: [],
      customers: [],
      audit_logs: [
        {
          id: "log-1",
          user: "System",
          action: "Initialize Database",
          timestamp: new Date().toISOString()
        }
      ]
    };

    this.init();
  }

  init() {
    try {
      if (fs.existsSync(DB_FILE) && fs.statSync(DB_FILE).isFile()) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        const parsed = JSON.parse(raw);
        this.data = { ...this.data, ...parsed };
        this.ensureSecuritySettings();
        return;
      }

      if (fs.existsSync(BUNDLED_DB_FILE) && fs.statSync(BUNDLED_DB_FILE).isFile()) {
        const raw = fs.readFileSync(BUNDLED_DB_FILE, 'utf-8');
        const parsed = JSON.parse(raw);
        this.data = { ...this.data, ...parsed };
        this.ensureSecuritySettings();
        this.save();
        return;
      }

      this.ensureSecuritySettings();
      this.save();
    } catch (err) {
      console.error('Error loading DB file, fallback to defaults:', err);
      this.ensureSecuritySettings();
    }
  }

  ensureSecuritySettings() {
    if (!this.data.settings) this.data.settings = { ...INITIAL_SETTINGS };
    let changed = false;

    if (!this.data.settings.admin_password_hash || !this.data.settings.admin_password_salt) {
      const initialPass = process.env.ADMIN_PASSWORD || 'Akshar@3375#Pro';
      const defaultSalt = process.env.VERCEL ? 'akshar-studio-salt-v1' : null;
      const { hash, salt } = hashSecret(initialPass, defaultSalt);
      this.data.settings.admin_password_hash = hash;
      this.data.settings.admin_password_salt = salt;
      delete this.data.settings.admin_pin;
      changed = true;
    }

    if (!this.data.settings.auth_secret) {
      this.data.settings.auth_secret =
        process.env.ADMIN_AUTH_SECRET ||
        (process.env.VERCEL
          ? crypto.createHash('sha256').update(this.data.settings.admin_password_hash + ':printshop-pro-session').digest('hex')
          : crypto.randomBytes(32).toString('hex'));
      changed = true;
    }

    if (
      !this.data.settings.printing_config ||
      !Array.isArray(this.data.settings.printing_config.mediaList) ||
      !this.data.settings.printing_config.updatedAt
    ) {
      this.data.settings.printing_config = JSON.parse(JSON.stringify(DEFAULT_PRINTING_CONFIG));
      changed = true;
    }

    if (this.data.settings.software_controls !== undefined) {
      delete this.data.settings.software_controls;
      changed = true;
    }

    if (changed && !process.env.VERCEL) {
      this.save();
    }
    return changed;
  }

  getAuthSecret() {
    this.ensureSecuritySettings();
    return process.env.ADMIN_AUTH_SECRET || this.data.settings.auth_secret;
  }

  verifyAdminCredentials(password) {
    this.ensureSecuritySettings();
    if (process.env.ADMIN_PASSWORD && String(password) === process.env.ADMIN_PASSWORD) {
      return true;
    }
    return verifySecret(
      password,
      this.data.settings.admin_password_hash,
      this.data.settings.admin_password_salt
    );
  }

  setAdminPassword(newPassword) {
    const { hash, salt } = hashSecret(newPassword);
    this.data.settings.admin_password_hash = hash;
    this.data.settings.admin_password_salt = salt;
    delete this.data.settings.admin_pin;
    this.save();
    return true;
  }

  getPayuConfig() {
    this.ensureSecuritySettings();
    const s = this.data.settings || {};
    const clientId = String(process.env.PAYU_CLIENT_ID || s.payu_client_id || '').trim();
    const clientSecret = String(process.env.PAYU_CLIENT_SECRET || s.payu_client_secret || '').trim();
    const merchantId = String(process.env.PAYU_MERCHANT_ID || s.payu_merchant_id || (clientId ? '13884989' : '')).trim();
    const key = String(process.env.PAYU_MERCHANT_KEY || s.payu_merchant_key || '').trim();
    const salt = String(process.env.PAYU_MERCHANT_SALT || s.payu_merchant_salt || '').trim();
    const modeRaw = String(process.env.PAYU_ENV || process.env.PAYU_MODE || s.payu_mode || 'live').trim().toLowerCase();
    const mode = (modeRaw === 'test' || modeRaw === 'sandbox' || modeRaw === 'uat') ? 'test' : 'live';
    const hasOAuthEnv = Boolean(process.env.PAYU_CLIENT_ID && process.env.PAYU_CLIENT_SECRET);
    const hasHostedEnv = Boolean(process.env.PAYU_MERCHANT_KEY && process.env.PAYU_MERCHANT_SALT);
    const hasEnv = hasOAuthEnv || hasHostedEnv;
    const oauthConfigured = Boolean(clientId && clientSecret && merchantId);
    const hostedConfigured = Boolean(key && salt);
    const configured = oauthConfigured || hostedConfigured;
    const hasSavedCreds = Boolean(s.payu_client_id || s.payu_merchant_key);
    const enabled = hasEnv
      ? (s.payu_enabled === false && hasSavedCreds ? false : true)
      : Boolean(s.payu_enabled);
    return {
      enabled: Boolean(enabled && configured),
      rawEnabled: Boolean(enabled),
      configured,
      oauthConfigured,
      hostedConfigured,
      mode,
      clientId,
      clientSecret,
      merchantId,
      key,
      salt
    };
  }

  getPublicSettings() {
    this.ensureSecuritySettings();
    const s = this.data.settings || {};
    const payu = this.getPayuConfig();
    return {
      brand_title: s.brand_title,
      business_name: s.business_name,
      tagline: s.tagline,
      upi_id: s.upi_id,
      whatsapp_number: s.whatsapp_number,
      gst_rate: s.gst_rate,
      shipping_fee: s.shipping_fee,
      free_shipping_threshold: s.free_shipping_threshold,
      order_prefix: s.order_prefix,
      payu_enabled: payu.enabled,
      payu_mode: payu.mode,
      payu_configured: payu.configured,
      payu_flow: payu.oauthConfigured ? 'oauth' : 'hosted',
      printing_config: this.getPrintingConfig()
    };
  }

  getPrintingConfig() {
    this.ensureSecuritySettings();
    return this.data.settings.printing_config || JSON.parse(JSON.stringify(DEFAULT_PRINTING_CONFIG));
  }

  savePrintingConfig(input) {
    this.ensureSecuritySettings();
    const existing = this.getPrintingConfig();
    const mediaList = Array.isArray(input?.mediaList)
      ? input.mediaList
          .filter(m => m && String(m.media || '').trim())
          .map(m => ({
            media: String(m.media).trim(),
            tagline: String(m.tagline || '').trim(),
            desc: String(m.desc || '').trim(),
            active: m.active !== false,
            sizes: Array.isArray(m.sizes)
              ? m.sizes
                  .filter(sz => sz && String(sz.name || '').trim())
                  .map(sz => ({
                    name: String(sz.name).trim(),
                    baseCost: Math.max(0, Number(sz.baseCost) || 0),
                    lamination: sz.lamination === null || sz.lamination === undefined || sz.lamination === ''
                      ? null
                      : Math.max(0, Number(sz.lamination) || 0),
                    cutting: sz.cutting === null || sz.cutting === undefined || sz.cutting === ''
                      ? null
                      : Math.max(0, Number(sz.cutting) || 0)
                  }))
              : []
          }))
      : existing.mediaList;

    const extraServices = Array.isArray(input?.extraServices)
      ? input.extraServices
          .filter(svc => svc && String(svc.name || '').trim())
          .map(svc => ({
            id: String(svc.id || `svc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`),
            name: String(svc.name).trim(),
            description: String(svc.description || '').trim(),
            price: Math.max(0, Number(svc.price) || 0),
            pricingMode: ['per_order', 'per_qty'].includes(svc.pricingMode) ? svc.pricingMode : 'per_sheet',
            active: svc.active !== false,
            badgeColor: ['blue', 'indigo', 'orange', 'emerald', 'purple'].includes(svc.badgeColor)
              ? svc.badgeColor
              : 'blue'
          }))
      : existing.extraServices || [];

    const updated = {
      mediaList,
      fullCutCreasingPrice:
        input?.fullCutCreasingPrice !== undefined
          ? Math.max(0, Number(input.fullCutCreasingPrice) || 0)
          : existing.fullCutCreasingPrice,
      fullCutCreasingLabel: String(input?.fullCutCreasingLabel || existing.fullCutCreasingLabel || 'Full Cut & Creasing / Scoring').trim(),
      fullCutCreasingDesc: String(input?.fullCutCreasingDesc || existing.fullCutCreasingDesc || '').trim(),
      fullCutCreasingActive:
        input?.fullCutCreasingActive !== undefined
          ? Boolean(input.fullCutCreasingActive)
          : existing.fullCutCreasingActive !== false,
      extraServices,
      updatedAt: new Date().toISOString()
    };

    this.data.settings.printing_config = updated;
    this.save();
    return updated;
  }

  getAdminSettingsSafe() {
    const s = { ...(this.data.settings || {}) };
    const payu = this.getPayuConfig();
    delete s.admin_password_hash;
    delete s.admin_password_salt;
    delete s.auth_secret;
    delete s.admin_pin;
    delete s.payu_merchant_salt;
    delete s.payu_client_secret;
    s.payu_enabled = payu.rawEnabled;
    s.payu_mode = payu.mode;
    s.payu_client_id = payu.clientId;
    s.payu_merchant_id = payu.merchantId;
    s.payu_client_secret_configured = Boolean(payu.clientSecret);
    s.payu_oauth_configured = payu.oauthConfigured;
    s.payu_merchant_key = payu.key;
    s.payu_salt_configured = Boolean(payu.salt);
    s.payu_configured = payu.configured;
    s.payu_env_override = Boolean(
      (process.env.PAYU_CLIENT_ID && process.env.PAYU_CLIENT_SECRET) ||
      (process.env.PAYU_MERCHANT_KEY && process.env.PAYU_MERCHANT_SALT)
    );
    return s;
  }

  sanitizeCustomer(cust) {
    if (!cust) return null;
    const copy = { ...cust };
    delete copy.pin_hash;
    delete copy.pin_salt;
    if (!copy.status) copy.status = 'pending';
    return copy;
  }

  getCustomerByPhone(phone) {
    if (!phone) return null;
    const cleanPhone = String(phone).replace(/[^0-9]/g, '').slice(-10);
    if (!cleanPhone) return null;
    return (this.data.customers || []).find(
      c => c.phone && c.phone.replace(/[^0-9]/g, '').endsWith(cleanPhone)
    ) || null;
  }

  getCustomersForAdmin() {
    const list = (this.data.customers || []).map(c => this.sanitizeCustomer(c));
    const rank = { pending: 0, approved: 1, rejected: 2 };
    return list.sort((a, b) => {
      const ra = rank[a.status || 'pending'] ?? 1;
      const rb = rank[b.status || 'pending'] ?? 1;
      if (ra !== rb) return ra - rb;
      return new Date(b.created_at || 0) - new Date(a.created_at || 0);
    });
  }

  registerCustomer({ name, phone, email, business_name, city, state, purpose, pin }) {
    if (!this.data.customers) this.data.customers = [];
    const cleanPhone = String(phone).replace(/[^0-9]/g, '').slice(-10);
    const existing = this.getCustomerByPhone(cleanPhone);

    const { hash, salt } = hashSecret(pin || cleanPhone.slice(-4));
    const now = new Date().toISOString();

    if (existing) {
      if (existing.status === 'approved') {
        return { alreadyApproved: true, customer: this.sanitizeCustomer(existing) };
      }
      existing.name = name;
      if (email) existing.email = email;
      if (business_name !== undefined) existing.business_name = business_name;
      if (city !== undefined) existing.city = city;
      if (state !== undefined) existing.state = state;
      if (purpose !== undefined) existing.purpose = purpose;
      existing.pin_hash = hash;
      existing.pin_salt = salt;
      existing.status = 'pending';
      existing.approval_note = '';
      existing.updated_at = now;
      this.save();
      return { alreadyApproved: false, customer: this.sanitizeCustomer(existing) };
    }

    const cust = {
      id: `cust-${Date.now()}`,
      name,
      phone: cleanPhone,
      email: email || '',
      business_name: business_name || '',
      city: city || '',
      state: state || '',
      purpose: purpose || 'Both',
      status: 'pending',
      pin_hash: hash,
      pin_salt: salt,
      saved_address: city || state ? { street: '', city: city || '', state: state || '', pincode: '', country: 'India' } : null,
      orders_count: 0,
      total_spent: 0,
      created_at: now,
      updated_at: now
    };
    this.data.customers.unshift(cust);
    this.save();
    return { alreadyApproved: false, customer: this.sanitizeCustomer(cust) };
  }

  authenticateCustomer({ phone, pin }) {
    const cust = this.getCustomerByPhone(phone);
    if (!cust) return { found: false };
    if (cust.pin_hash && cust.pin_salt) {
      const ok = verifySecret(pin, cust.pin_hash, cust.pin_salt);
      if (!ok) return { found: true, validPin: false };
    } else if (!pin) {
      return { found: true, validPin: false };
    }
    cust.last_login = new Date().toISOString();
    this.save();
    return { found: true, validPin: true, customer: this.sanitizeCustomer(cust) };
  }

  changeCustomerPassword({ phone, current_password, new_password }) {
    const cust = this.getCustomerByPhone(phone);
    if (!cust) return { found: false };
    const currentStr = String(current_password || '').trim();
    const newStr = String(new_password || '').trim();

    if (cust.pin_hash && cust.pin_salt) {
      const ok = verifySecret(currentStr, cust.pin_hash, cust.pin_salt);
      if (!ok) return { found: true, validCurrent: false };
    } else {
      const fallbackPin = String(cust.phone || '').slice(-4);
      if (!currentStr || currentStr !== fallbackPin) {
        return { found: true, validCurrent: false };
      }
    }

    const { hash, salt } = hashSecret(newStr);
    cust.pin_hash = hash;
    cust.pin_salt = salt;
    cust.updated_at = new Date().toISOString();
    this.save();
    return { found: true, validCurrent: true, customer: this.sanitizeCustomer(cust) };
  }

  updateCustomerStatus(idOrPhone, { status, approval_note, reviewed_by }) {
    if (!this.data.customers) return null;
    const cleanDigits = String(idOrPhone).replace(/[^0-9]/g, '').slice(-10);
    const cust = this.data.customers.find(
      c => c.id === idOrPhone || (cleanDigits && c.phone && c.phone.replace(/[^0-9]/g, '').endsWith(cleanDigits))
    );
    if (!cust) return null;
    cust.status = status;
    cust.approval_note = approval_note || '';
    cust.reviewed_by = reviewed_by || 'Studio Admin';
    cust.updated_at = new Date().toISOString();
    if (status === 'approved') {
      cust.approved_at = cust.updated_at;
    }
    this.save();
    return this.sanitizeCustomer(cust);
  }

  save() {
    try {
      const dir = path.dirname(DB_FILE);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.warn('Warning writing database file (handled for read-only environments):', err.message);
    }
  }

  getRemoteConfig() {
    const env = process.env;
    // 1. Standard or custom-prefixed Vercel KV / Upstash REST API
    let kvUrl = env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL;
    let kvToken = env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN;
    let kvType = env.KV_REST_API_URL ? 'vercel-kv' : 'upstash-redis';

    if (!kvUrl || !kvToken) {
      for (const key of Object.keys(env)) {
        if ((key.endsWith('_REST_API_URL') || key.endsWith('_UPSTASH_REDIS_REST_URL')) && env[key]) {
          const tokenKey = key.replace(/_URL$/, '_TOKEN');
          if (env[tokenKey]) {
            kvUrl = env[key];
            kvToken = env[tokenKey];
            kvType = key.includes('UPSTASH') ? 'upstash-redis' : 'vercel-kv';
            break;
          }
        }
      }
    }

    if (kvUrl && kvToken) {
      return {
        type: kvType,
        url: kvUrl.replace(/\/+$/, ''),
        token: kvToken
      };
    }

    // 2. Native Redis TCP/TLS URL (REDIS_URL or *_REDIS_URL / *_KV_URL)
    let redisUrl = env.REDIS_URL || env.KV_URL || env.UPSTASH_REDIS_URL;
    if (!redisUrl) {
      for (const key of Object.keys(env)) {
        if ((key.endsWith('_REDIS_URL') || key.endsWith('_KV_URL')) && env[key] && /^rediss?:\/\//i.test(env[key])) {
          redisUrl = env[key];
          break;
        }
      }
    }
    if (redisUrl && /^rediss?:\/\//i.test(redisUrl)) {
      return {
        type: 'redis-url',
        url: redisUrl
      };
    }

    // 3. Firebase Realtime Database
    const fbUrl = env.FIREBASE_RTDB_URL;
    if (fbUrl) {
      return {
        type: 'firebase-rtdb',
        url: fbUrl.replace(/\/+$/, ''),
        secret: env.FIREBASE_RTDB_SECRET || ''
      };
    }

    return null;
  }

  isRemotePersistenceEnabled() {
    return Boolean(this.getRemoteConfig());
  }

  getDetectedDbEnvKeys() {
    return Object.keys(process.env).filter(k =>
      /REDIS|KV_|BLOB_|POSTGRES|DATABASE|FIREBASE|SUPABASE|UPSTASH/i.test(k)
    );
  }

  getPersistenceStatus() {
    const remote = this.getRemoteConfig();
    const detectedEnvKeys = this.getDetectedDbEnvKeys();
    if (remote) {
      return {
        persistent: true,
        backend: remote.type,
        isVercel: Boolean(process.env.VERCEL),
        detectedEnvKeys
      };
    }
    if (process.env.VERCEL) {
      return {
        persistent: false,
        backend: 'ephemeral-tmp',
        isVercel: true,
        detectedEnvKeys
      };
    }
    return {
      persistent: true,
      backend: 'local-disk',
      isVercel: false,
      detectedEnvKeys
    };
  }

  async syncFromRemote(force = false) {
    const remote = this.getRemoteConfig();
    if (!remote) return false;

    const now = Date.now();
    if (!force && this._lastRemoteSyncAt && now - this._lastRemoteSyncAt < 1500) {
      return true;
    }

    if (this._syncPromise) {
      return this._syncPromise;
    }

    this._syncPromise = (async () => {
      try {
        let parsed = null;
        if (remote.type === 'vercel-kv' || remote.type === 'upstash-redis') {
          const res = await fetch(`${remote.url}/get/printshop_pro_state_v1`, {
            headers: { Authorization: `Bearer ${remote.token}` },
            signal: AbortSignal.timeout(4000)
          });
          if (res.ok) {
            const json = await res.json();
            if (json && json.result) {
              parsed = typeof json.result === 'string' ? JSON.parse(json.result) : json.result;
            }
          }
        } else if (remote.type === 'redis-url') {
          const raw = await sendRedisUrlCommand(remote.url, ['GET', 'printshop_pro_state_v1']);
          if (raw) {
            parsed = JSON.parse(raw);
          }
        } else if (remote.type === 'firebase-rtdb') {
          const authQuery = remote.secret ? `?auth=${encodeURIComponent(remote.secret)}` : '';
          const res = await fetch(`${remote.url}/printshop_pro_state_v1.json${authQuery}`, {
            signal: AbortSignal.timeout(4000)
          });
          if (res.ok) {
            const json = await res.json();
            if (json && typeof json === 'object') {
              parsed = json;
            }
          }
        }

        if (parsed && typeof parsed === 'object') {
          this.data = {
            ...this.data,
            ...parsed,
            settings: {
              ...(this.data.settings || {}),
              ...(parsed.settings || {})
            }
          };
          const upgraded = this.ensureSecuritySettings();
          this.save();
          if (upgraded) {
            await this.flushRemote();
          }
        }
        this._lastRemoteSyncAt = Date.now();
        return true;
      } catch (err) {
        console.warn('[DB] Remote sync read notice:', err.message);
        return false;
      } finally {
        this._syncPromise = null;
      }
    })();

    return this._syncPromise;
  }

  async flushRemote() {
    const remote = this.getRemoteConfig();
    if (!remote) return false;

    try {
      const payloadStr = JSON.stringify(this.data);
      if (remote.type === 'vercel-kv' || remote.type === 'upstash-redis') {
        const res = await fetch(remote.url, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${remote.token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(['SET', 'printshop_pro_state_v1', payloadStr]),
          signal: AbortSignal.timeout(5000)
        });
        if (!res.ok) {
          console.warn('[DB] Remote Redis flush returned status:', res.status);
          return false;
        }
      } else if (remote.type === 'redis-url') {
        await sendRedisUrlCommand(remote.url, ['SET', 'printshop_pro_state_v1', payloadStr]);
      } else if (remote.type === 'firebase-rtdb') {
        const authQuery = remote.secret ? `?auth=${encodeURIComponent(remote.secret)}` : '';
        const res = await fetch(`${remote.url}/printshop_pro_state_v1.json${authQuery}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: payloadStr,
          signal: AbortSignal.timeout(5000)
        });
        if (!res.ok) {
          console.warn('[DB] Remote Firebase flush returned status:', res.status);
          return false;
        }
      }
      this._lastRemoteSyncAt = Date.now();
      return true;
    } catch (err) {
      console.warn('[DB] Remote flush warning:', err.message);
      return false;
    }
  }

  // Master ordered category list for Akshar PrintShop Pro
  static ORDERED_CATEGORIES = [
    "Personalized Print Service",
    "Commercial Printing",
    "Sheet Printing",
    "Stickers & Labels",
    "Business Stationery",
    "Event & Party Printing"
  ];

  // --- Products ---
  getProducts(filters = {}) {
    let list = [...this.data.products];
    if (filters.category) {
      list = list.filter(p => p.category.toLowerCase() === filters.category.toLowerCase() || p.category_slug === filters.category.toLowerCase());
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        (p.tags && p.tags.some(t => t.toLowerCase().includes(q))) ||
        (p.keywords && p.keywords.some(k => k.toLowerCase().includes(q))) ||
        (p.material && p.material.toLowerCase().includes(q))
      );
    }
    if (filters.featured) {
      list = list.filter(p => p.featured);
    }

    // Sort products by priority categories
    list.sort((a, b) => {
      const idxA = Database.ORDERED_CATEGORIES.findIndex(c => c.toLowerCase() === (a.category || '').toLowerCase());
      const idxB = Database.ORDERED_CATEGORIES.findIndex(c => c.toLowerCase() === (b.category || '').toLowerCase());
      const posA = idxA === -1 ? 999 : idxA;
      const posB = idxB === -1 ? 999 : idxB;
      if (posA !== posB) return posA - posB;
      return (a.name || '').localeCompare(b.name || '');
    });

    return list;
  }

  getProductById(idOrSku) {
    return this.data.products.find(p => p.id === idOrSku || p.sku === idOrSku);
  }

  saveProduct(product) {
    const idx = this.data.products.findIndex(p => p.id === product.id || p.sku === product.sku);
    if (idx >= 0) {
      this.data.products[idx] = { ...this.data.products[idx], ...product, updated_at: new Date().toISOString() };
    } else {
      if (!product.id) product.id = `prod-${Date.now()}`;
      product.created_at = new Date().toISOString();
      this.data.products.unshift(product);
    }
    this.save();
    return product;
  }

  deleteProduct(id) {
    this.data.products = this.data.products.filter(p => p.id !== id && p.sku !== id);
    this.save();
    return true;
  }

  // --- Categories ---
  getCategories() {
    const configuredCategories = this.data.categories || [];
    const prodCategories = [...new Set((this.data.products || []).map(p => p.category).filter(Boolean))];

    const result = [...configuredCategories];
    for (const catName of prodCategories) {
      if (!result.some(c => (c.name || '').toLowerCase() === catName.toLowerCase())) {
        const slug = catName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        let icon = 'Printer';
        const lower = catName.toLowerCase();
        if (lower.includes('sticker') || lower.includes('label')) icon = 'Tag';
        else if (lower.includes('card') || lower.includes('stationery')) icon = 'FileText';
        else if (lower.includes('party') || lower.includes('event')) icon = 'Calendar';
        result.push({
          id: `cat-${slug}`,
          name: catName,
          slug: slug,
          description: `High-quality ${catName} solutions customized to your specifications.`,
          icon: icon,
          subcategories: []
        });
      }
    }
    return result;
  }

  saveCategory(category) {
    const idx = this.data.categories.findIndex(c => c.id === category.id);
    if (idx >= 0) {
      this.data.categories[idx] = { ...this.data.categories[idx], ...category };
    } else {
      this.data.categories.push(category);
    }
    this.save();
    return category;
  }

  // --- Orders ---
  getOrders(filters = {}) {
    let list = [...this.data.orders];
    if (filters.order_status) {
      list = list.filter(o => o.order_status === filters.order_status);
    }
    if (filters.payment_status) {
      list = list.filter(o => o.payment_status === filters.payment_status);
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(o =>
        o.order_number.toLowerCase().includes(q) ||
        o.customer_name.toLowerCase().includes(q) ||
        o.customer_phone.toLowerCase().includes(q) ||
        o.customer_email.toLowerCase().includes(q) ||
        (o.items && o.items.some(i => i.sku.toLowerCase().includes(q)))
      );
    }
    // Return latest first
    return list.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
  }

  getOrderById(idOrNum) {
    if (!idOrNum) return null;
    const clean = String(idOrNum).trim();
    // 1. Check exact order_number or id
    const exact = this.data.orders.find(o => 
      o.id === clean || 
      (o.order_number && o.order_number.toLowerCase() === clean.toLowerCase())
    );
    if (exact) return exact;

    // 2. Check customer phone match (last 10 digits)
    const digitsOnly = clean.replace(/[^0-9]/g, '');
    if (digitsOnly.length >= 10) {
      const targetPhone = digitsOnly.slice(-10);
      const byPhone = this.data.orders.filter(o => 
        o.customer_phone && o.customer_phone.replace(/[^0-9]/g, '').endsWith(targetPhone)
      ).sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
      if (byPhone.length > 0) return byPhone[0];
    }
    return null;
  }

  getOrderByPayuTxnId(txnid) {
    if (!txnid) return null;
    const clean = String(txnid).trim();
    return (this.data.orders || []).find(o => o.payu_txnid === clean || o.payu_invoice_number === clean) || null;
  }

  getOrdersByCustomerPhone(phone) {
    if (!phone) return [];
    const cleanDigits = String(phone).replace(/[^0-9]/g, '').slice(-10);
    if (!cleanDigits) return [];
    return this.data.orders.filter(o => 
      o.customer_phone && o.customer_phone.replace(/[^0-9]/g, '').endsWith(cleanDigits)
    ).sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
  }


  createOrder(order) {
    if (!order.id) order.id = `ord-${Date.now()}`;
    if (!order.order_number) {
      const d = new Date();
      const dateStr = d.toISOString().slice(0, 10).replace(/-/g, '');
      const count = (this.data.orders.length + 1).toString().padStart(4, '0');
      order.order_number = `${this.data.settings.order_prefix || 'CRQ'}-${dateStr}-${count}`;
    }
    order.created_at = new Date().toISOString();
    order.updated_at = new Date().toISOString();
    order.order_status = order.order_status || 'NEW';
    order.payment_status = order.payment_status || 'Pending';

    // Build timeline
    order.timeline = [
      { status: "NEW", label: "Order Placed", date: order.created_at, completed: true, current: true },
      { status: "PAYMENT PENDING", label: "Payment Verification", completed: false },
      { status: "DESIGN APPROVAL", label: "Artwork Approval", completed: false },
      { status: "PRODUCTION", label: "In Production", completed: false },
      { status: "QUALITY CHECK", label: "Quality Inspection", completed: false },
      { status: "PACKING", label: "Packing & Boxing", completed: false },
      { status: "READY TO DISPATCH", label: "Shipping Manifest Ready", completed: false },
      { status: "DISPATCHED", label: "Dispatched with Tracking", completed: false },
      { status: "DELIVERED", label: "Delivered", completed: false }
    ];

    this.data.orders.unshift(order);

    // Also update/create customer record
    this.upsertCustomer({
      name: order.customer_name,
      email: order.customer_email,
      phone: order.customer_phone,
      amount: order.grand_total,
      address: order.shipping_address
    });

    this.save();
    return order;
  }

  updateOrder(orderNumber, updates) {
    const idx = this.data.orders.findIndex(o => o.order_number === orderNumber || o.id === orderNumber);
    if (idx >= 0) {
      this.data.orders[idx] = {
        ...this.data.orders[idx],
        ...updates,
        updated_at: new Date().toISOString()
      };
      this.save();
      return this.data.orders[idx];
    }
    return null;
  }

  deleteOrder(orderNumber) {
    if (!this.data.orders) return false;
    const clean = String(orderNumber).trim();
    const idx = this.data.orders.findIndex(o => o.order_number === clean || o.id === clean);
    if (idx === -1) return false;
    const deleted = this.data.orders.splice(idx, 1)[0];

    // Remove associated payments, production jobs, and design proofs
    if (this.data.payments) {
      this.data.payments = this.data.payments.filter(
        p => p.order_number !== clean && p.order_id !== deleted.id
      );
    }
    if (this.data.production_jobs) {
      this.data.production_jobs = this.data.production_jobs.filter(
        j => j.order_number !== clean && j.order_id !== deleted.id
      );
    }
    if (this.data.design_proofs) {
      this.data.design_proofs = this.data.design_proofs.filter(
        d => d.order_number !== clean && d.order_id !== deleted.id
      );
    }

    this.save();
    return true;
  }

  deleteCustomer(idOrPhone) {
    if (!this.data.customers) return false;
    const cleanDigits = String(idOrPhone).replace(/[^0-9]/g, '').slice(-10);
    const idx = this.data.customers.findIndex(c => 
      c.id === idOrPhone || 
      (cleanDigits && c.phone && c.phone.replace(/[^0-9]/g, '').endsWith(cleanDigits))
    );
    if (idx === -1) return false;
    this.data.customers.splice(idx, 1);
    this.save();
    return true;
  }

  upsertCustomer({ name, email, phone, amount, address }) {
    if (!this.data.customers) this.data.customers = [];
    const cleanPhone = phone ? String(phone).replace(/[^0-9]/g, '').slice(-10) : '';
    let cust = this.data.customers.find(c => 
      (cleanPhone && c.phone && c.phone.replace(/[^0-9]/g, '').endsWith(cleanPhone)) ||
      (email && c.email && c.email.toLowerCase() === email.toLowerCase())
    );

    if (cust) {
      cust.orders_count = (cust.orders_count || 1) + 1;
      cust.total_spent = (cust.total_spent || 0) + (amount || 0);
      if (name && (!cust.name || cust.name === 'Guest Customer')) cust.name = name;
      if (email && !cust.email) cust.email = email;
      if (address && !cust.saved_address) cust.saved_address = address;
      cust.last_order_at = new Date().toISOString();
    } else {
      cust = {
        id: `cust-${Date.now()}`,
        name: name || (cleanPhone ? `Customer ${cleanPhone.slice(-4)}` : "Guest Customer"),
        email: email || "",
        phone: cleanPhone || phone || "",
        saved_address: address || null,
        orders_count: 1,
        total_spent: amount || 0,
        created_at: new Date().toISOString(),
        last_order_at: new Date().toISOString()
      };
      this.data.customers.push(cust);
    }
    this.save();
    return cust;
  }


  // --- Payments ---
  getPayments() {
    return this.data.payments.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
  }

  claimPayment({ order_number, utr, screenshot_url, amount }) {
    const payment = {
      id: `pay-${Date.now()}`,
      order_number,
      amount: Number(amount),
      utr: utr || "",
      screenshot_url: screenshot_url || "",
      status: "Customer Claimed Paid",
      created_at: new Date().toISOString()
    };
    this.data.payments.unshift(payment);

    // Update the corresponding order
    this.updateOrder(order_number, {
      payment_status: "Customer Claimed Paid",
      utr: utr,
      payment_screenshot: screenshot_url
    });

    this.save();
    return payment;
  }

  recordGatewayPayment({
    order_number,
    gateway = 'PayU',
    txnid = '',
    mihpayid = '',
    bank_ref_num = '',
    payment_mode = '',
    amount = 0,
    status = 'Verified',
    error_message = ''
  }) {
    if (!this.data.payments) this.data.payments = [];
    const isSuccess = status === 'Verified';
    const existingIdx = this.data.payments.findIndex(
      p => (txnid && p.txnid === txnid) || (mihpayid && p.mihpayid === mihpayid)
    );

    const record = {
      id: existingIdx >= 0 ? this.data.payments[existingIdx].id : `pay-${Date.now()}`,
      order_number,
      amount: Number(amount),
      gateway,
      txnid: String(txnid || ''),
      mihpayid: String(mihpayid || ''),
      bank_ref_num: String(bank_ref_num || ''),
      payment_mode: String(payment_mode || ''),
      utr: String(bank_ref_num || mihpayid || txnid || ''),
      screenshot_url: '',
      status,
      verified_by: isSuccess ? `${gateway} Auto-Verify` : undefined,
      verified_at: isSuccess ? new Date().toISOString() : undefined,
      rejection_reason: !isSuccess ? error_message || 'Gateway payment failed' : undefined,
      created_at: existingIdx >= 0 ? this.data.payments[existingIdx].created_at : new Date().toISOString()
    };

    const order = this.getOrderById(order_number);
    // Never downgrade an already verified order on a late failure/unverified webhook
    if (order && order.payment_status === 'Verified' && !isSuccess) {
      return this.data.payments.find(p => p.order_number === order_number && p.status === 'Verified') || record;
    }

    if (existingIdx >= 0) {
      this.data.payments[existingIdx] = record;
    } else {
      this.data.payments.unshift(record);
    }

    if (order) {
      const updates = {
        payment_status: status,
        order_status: isSuccess ? 'PAYMENT VERIFIED' : 'PAYMENT PENDING',
        payment_gateway: gateway,
        payment_mode: String(payment_mode || ''),
        payment_id: String(mihpayid || txnid || ''),
        payu_txnid: String(txnid || order.payu_txnid || ''),
        utr: String(bank_ref_num || mihpayid || order.utr || '')
      };

      if (isSuccess && Array.isArray(order.timeline)) {
        updates.timeline = order.timeline.map((step) => {
          if (step.status === 'NEW' || step.status === 'PAYMENT PENDING') {
            return {
              ...step,
              completed: true,
              current: step.status === 'PAYMENT PENDING',
              date: step.date || new Date().toISOString()
            };
          }
          return { ...step, current: false };
        });
      }
      this.updateOrder(order.order_number, updates);
    }

    this.logAudit({
      user: `${gateway} Gateway`,
      action: isSuccess ? `Auto-Verified Payment (${payment_mode || 'Online'})` : `Gateway Payment ${status}`,
      entity_type: 'Order',
      entity_id: order_number,
      new_value: isSuccess ? `₹${amount} • Ref: ${mihpayid || bank_ref_num || txnid}` : error_message || status
    });

    this.save();
    return record;
  }

  verifyPayment({ payment_id, order_number, verified_by, action, rejection_reason }) {
    const status = action === 'verify' ? 'Verified' : 'Verification Required';
    const pIdx = this.data.payments.findIndex(p => p.id === payment_id || p.order_number === order_number);
    if (pIdx >= 0) {
      this.data.payments[pIdx].status = status;
      this.data.payments[pIdx].verified_by = verified_by;
      this.data.payments[pIdx].verified_at = new Date().toISOString();
      if (rejection_reason) this.data.payments[pIdx].rejection_reason = rejection_reason;
    }

    const orderStatus = action === 'verify' ? 'PAYMENT VERIFIED' : 'PAYMENT PENDING';
    this.updateOrder(order_number, {
      payment_status: status,
      order_status: orderStatus
    });

    this.logAudit({
      user: verified_by,
      action: action === 'verify' ? 'Verified Payment' : 'Rejected Payment',
      entity_type: 'Order',
      entity_id: order_number,
      new_value: status
    });

    this.save();
    return { success: true, status };
  }

  // --- Production & QC & Dispatch ---
  getProductionJobs() {
    return this.data.production_jobs;
  }

  updateProductionJob(id, updates) {
    const idx = this.data.production_jobs.findIndex(j => j.id === id || j.order_number === id);
    if (idx >= 0) {
      this.data.production_jobs[idx] = { ...this.data.production_jobs[idx], ...updates };
      this.save();
      return this.data.production_jobs[idx];
    }
    return null;
  }

  saveQcRecord(record) {
    record.id = record.id || `qc-${Date.now()}`;
    record.passed_at = new Date().toISOString();
    this.data.qc_records.unshift(record);
    this.save();
    return record;
  }

  saveShipment(shipment) {
    shipment.id = shipment.id || `shp-${Date.now()}`;
    shipment.dispatch_date = shipment.dispatch_date || new Date().toISOString();
    this.data.shipments.unshift(shipment);
    this.save();
    return shipment;
  }

  // --- Design Proofs ---
  getDesignProofs(order_number) {
    if (order_number) {
      return this.data.design_proofs.filter(d => d.order_number === order_number);
    }
    return this.data.design_proofs;
  }

  saveDesignProof(proof) {
    const idx = this.data.design_proofs.findIndex(p => p.order_number === proof.order_number);
    if (idx >= 0) {
      this.data.design_proofs[idx] = { ...this.data.design_proofs[idx], ...proof, updated_at: new Date().toISOString() };
    } else {
      proof.id = `proof-${Date.now()}`;
      proof.created_at = new Date().toISOString();
      this.data.design_proofs.unshift(proof);
    }
    this.save();
    return proof;
  }

  // --- Settings ---
  getSettings() {
    return this.data.settings;
  }

  updateSettings(newSettings) {
    const incoming = { ...(newSettings || {}) };
    delete incoming.admin_password_hash;
    delete incoming.admin_password_salt;
    delete incoming.auth_secret;
    delete incoming.admin_pin;
    delete incoming.payu_salt_configured;
    delete incoming.payu_client_secret_configured;
    delete incoming.payu_oauth_configured;
    delete incoming.payu_configured;
    delete incoming.payu_env_override;
    // Preserve existing PayU salt / client secret if admin leaves field blank or masked
    if (
      incoming.payu_merchant_salt === undefined ||
      incoming.payu_merchant_salt === null ||
      String(incoming.payu_merchant_salt).trim() === '' ||
      String(incoming.payu_merchant_salt).includes('••••')
    ) {
      delete incoming.payu_merchant_salt;
    } else {
      incoming.payu_merchant_salt = String(incoming.payu_merchant_salt).trim();
    }
    if (
      incoming.payu_client_secret === undefined ||
      incoming.payu_client_secret === null ||
      String(incoming.payu_client_secret).trim() === '' ||
      String(incoming.payu_client_secret).includes('••••')
    ) {
      delete incoming.payu_client_secret;
    } else {
      incoming.payu_client_secret = String(incoming.payu_client_secret).trim();
    }
    if (incoming.payu_merchant_key !== undefined) {
      incoming.payu_merchant_key = String(incoming.payu_merchant_key || '').trim();
    }
    if (incoming.payu_client_id !== undefined) {
      incoming.payu_client_id = String(incoming.payu_client_id || '').trim();
    }
    if (incoming.payu_merchant_id !== undefined) {
      incoming.payu_merchant_id = String(incoming.payu_merchant_id || '').trim();
    }
    this.data.settings = { ...this.data.settings, ...incoming };
    this.save();
    return this.data.settings;
  }

  // --- Audit Logs ---
  logAudit({ user, action, entity_type, entity_id, prev_value, new_value }) {
    const log = {
      id: `log-${Date.now()}`,
      user: user || "Admin",
      action,
      entity_type,
      entity_id,
      prev_value,
      new_value,
      timestamp: new Date().toISOString()
    };
    this.data.audit_logs.unshift(log);
    // Keep max 500 logs
    if (this.data.audit_logs.length > 500) {
      this.data.audit_logs = this.data.audit_logs.slice(0, 500);
    }
    this.save();
  }

  getAuditLogs() {
    return this.data.audit_logs;
  }
}

module.exports = new Database();

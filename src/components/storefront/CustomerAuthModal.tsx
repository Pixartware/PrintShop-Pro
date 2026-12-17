import React, { useState, useEffect } from 'react';
import { useCustomerAuth } from '../../context/CustomerAuthContext';
import { useSettings } from '../../context/SettingsContext';
import {
  X,
  User,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Building2,
  MapPin,
  Lock,
  Clock,
  CheckCircle2,
  XCircle,
  MessageCircle,
  LogOut,
  Mail
} from 'lucide-react';

interface CustomerAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  prefillPhone?: string;
  prefillName?: string;
  initialMode?: 'login' | 'register';
}

export const CustomerAuthModal: React.FC<CustomerAuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  prefillPhone = '',
  prefillName = '',
  initialMode = 'login'
}) => {
  const {
    customer,
    isLoggedIn,
    isApproved,
    isPending,
    isRejected,
    loginCustomer,
    logoutCustomer,
    refreshCustomerStatus
  } = useCustomerAuth();
  const { settings } = useSettings();

  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState(prefillName);
  const [phone, setPhone] = useState(prefillPhone);
  const [email, setEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('Gujarat');
  const [purpose, setPurpose] = useState<'Printing' | 'Commercial Bulk' | 'Both'>('Printing');
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusCheckedMsg, setStatusCheckedMsg] = useState<string | null>(null);

  const cleanWhatsapp = String(settings.whatsapp_number || '919016671446').replace(/[^0-9]/g, '');

  useEffect(() => {
    if (prefillPhone) setPhone(prefillPhone.replace(/[^0-9]/g, '').slice(-10));
    if (prefillName) setName(prefillName);
  }, [prefillPhone, prefillName]);

  if (!isOpen) return null;

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/[^0-9]/g, '').slice(-10);
    const cleanPin = pin.trim();

    if (cleanName.length < 2) {
      setErrorMsg('તમારું પૂરું નામ દાખલ કરવું ફરજિયાત છે (Full Name required).');
      return;
    }
    if (cleanPhone.length !== 10) {
      setErrorMsg('કૃપા કરીને ૧૦ અંકનો મોબાઈલ નંબર દાખલ કરો (Valid 10-digit mobile required).');
      return;
    }
    if (cleanPin.length < 4) {
      setErrorMsg('ઓછામાં ઓછો ૪ અંકનો પાસવર્ડ / PIN બનાવો (Min 4 characters).');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/customer/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          email: email.trim(),
          business_name: businessName.trim(),
          city: city.trim(),
          state: stateName.trim(),
          purpose,
          pin: cleanPin
        })
      });
      const data = await res.json();
      if (res.ok && data.success && data.customer) {
        loginCustomer(data.customer, [], null);
        setStatusCheckedMsg('રજીસ્ટ્રેશન સફળતાપૂર્વક મોકલાયું! હવે એડમિન રિવ્યૂ અને અપ્રૂવલની રાહ જુઓ.');
      } else {
        setErrorMsg(data.error || 'Registration failed. Please check details.');
        if (data.alreadyApproved) {
          setMode('login');
        }
      }
    } catch {
      setErrorMsg('Server connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const cleanPhone = phone.replace(/[^0-9]/g, '').slice(-10);
    if (cleanPhone.length !== 10 || !pin.trim()) {
      setErrorMsg('મોબાઈલ નંબર અને પાસવર્ડ / PIN દાખલ કરો.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/customer/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone, pin: pin.trim() })
      });
      const data = await res.json();
      if (res.ok && data.success && data.customer) {
        loginCustomer(data.customer, data.orders || [], data.token || null);
        if (data.customer.status === 'approved') {
          onClose();
          if (onSuccess) onSuccess();
        }
      } else {
        setErrorMsg(data.error || 'Login failed. Please verify your mobile number and password.');
        if (data.notRegistered) {
          setMode('register');
        }
      }
    } catch {
      setErrorMsg('Cannot reach authentication server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckApproval = async () => {
    setLoading(true);
    setStatusCheckedMsg(null);
    const updated = await refreshCustomerStatus();
    setLoading(false);
    if (updated?.status === 'approved') {
      onClose();
      if (onSuccess) onSuccess();
    } else if (updated?.status === 'rejected') {
      setStatusCheckedMsg('તમારું રજીસ્ટ્રેશન રિજેક્ટ થયું છે. વધુ માહિતી માટે સ્ટુડિયોનો સંપર્ક કરો.');
    } else {
      setStatusCheckedMsg('હજુ એડમિન રિવ્યૂ બાકી છે. અપ્રૂવ થતાં જ અહીંથી ઍક્સેસ ખુલી જશે.');
    }
  };

  // Pending / Rejected Approval Review Screen
  if (isLoggedIn && customer && !isApproved) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs overflow-y-auto">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full overflow-hidden my-8 animate-scale-in">
          <div className="bg-slate-50 dark:bg-slate-950 p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-blue-200 dark:border-blue-800 p-1 flex items-center justify-center">
                <img src="/logo-mark.png" alt="Akshar PrintShop Pro" className="w-full h-full object-contain" />
              </div>
              <div>
                <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {isRejected ? 'Registration Not Approved' : 'Pending Admin Approval'}
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {customer.name} • +91 {customer.phone}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-5 text-center">
            <div
              className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center ${
                isRejected
                  ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-600'
                  : 'bg-amber-100 dark:bg-amber-950/60 text-amber-600'
              }`}
            >
              {isRejected ? <XCircle className="w-9 h-9" /> : <Clock className="w-9 h-9" />}
            </div>

            {isPending ? (
              <div className="space-y-2">
                <span className="inline-block text-[11px] uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                  Admin Review Required
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  તમારું એકાઉન્ટ એડમિન અપ્રૂવલ માટે રિવ્યૂમાં છે
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  પ્રિન્ટિંગ ભાવ જોવા અને પ્રિન્ટ ઓર્ડર કરવા માટે એડમિન દ્વારા અપ્રૂવલ જરૂરી છે. એડમિન તમારું ફોર્મ ચકાસીને અપ્રૂવલ આપશે.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <h3 className="text-lg font-extrabold text-rose-600">Registration Rejected</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {customer.approval_note || 'Your registration was declined by the studio administrator.'}
                </p>
              </div>
            )}

            {statusCheckedMsg && (
              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-xs text-blue-900 dark:text-blue-200 font-semibold">
                {statusCheckedMsg}
              </div>
            )}

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={handleCheckApproval}
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                <span>Check Approval Status (સ્ટેટસ તપાસો)</span>
              </button>

              <a
                href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
                  `Hello Akshar PrintShop Pro Admin, I have registered for an account.\nName: ${customer.name}\nMobile: +91 ${customer.phone}\nBusiness: ${customer.business_name || '-'}\nCity: ${customer.city || '-'}\nPlease approve my registration.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Request Fast Approval on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={logoutCustomer}
                className="text-xs font-semibold text-slate-500 hover:text-rose-600 flex items-center justify-center gap-1.5 mx-auto pt-2 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Use Different Mobile Number / Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full overflow-hidden my-8 animate-scale-in">
        {/* Header */}
        <div className="bg-slate-50 dark:bg-slate-950 p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-blue-200 dark:border-blue-800 ring-2 ring-blue-500/20 p-1 shadow-xs flex items-center justify-center overflow-hidden">
              <img src="/logo-mark.png" alt="Akshar PrintShop Pro Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h2 className="font-extrabold text-base text-slate-900 dark:text-white leading-tight">
                {mode === 'login' ? 'Member Login' : 'New Member Registration'}
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                Admin-verified access for Print Pricing &amp; Orders
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switch Tabs */}
        <div className="p-4 pb-0">
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg(null);
              }}
              className={`py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Login (લોગિન)
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setErrorMsg(null);
              }}
              className={`py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                mode === 'register'
                  ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              New Registration (નવું ખાતું)
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 pt-4">
          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {mode === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5">
                  Mobile Number (મોબાઇલ નંબર) <span className="text-rose-500">*</span>
                </label>
                <div className="relative flex items-center">
                  <div className="absolute left-3 flex items-center gap-1.5 border-r border-slate-200 dark:border-slate-700 pr-2.5 py-1 text-xs font-bold text-slate-600 dark:text-slate-300 select-none">
                    <span>🇮🇳</span>
                    <span>+91</span>
                  </div>
                  <input
                    type="tel"
                    maxLength={10}
                    placeholder="90166 71446"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl py-3 pl-20 pr-4 text-sm font-semibold tracking-wider text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-600"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5">
                  Password / PIN <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="Enter your password or 4-digit PIN"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl py-3 pl-10 pr-4 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-600"
                    required
                  />
                  <Lock className="w-4 h-4 text-blue-600 dark:text-blue-400 absolute left-3.5 top-3.5 pointer-events-none" />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 text-white font-extrabold py-3.5 px-4 rounded-xl text-sm shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
                <span>{loading ? 'Verifying...' : 'Login to Account'}</span>
              </button>

              <p className="text-center text-xs text-slate-500 dark:text-slate-400 pt-1">
                નવા યુઝર છો?{' '}
                <button
                  type="button"
                  onClick={() => setMode('register')}
                  className="text-blue-600 dark:text-blue-400 font-bold underline cursor-pointer"
                >
                  અહીં રજીસ્ટ્રેશન ફોર્મ ભરો
                </button>
              </p>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-3.5 max-h-[65vh] overflow-y-auto pr-1">
              <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 text-[11px] text-blue-900 dark:text-blue-200 font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>રજીસ્ટ્રેશન ફોર્મ ભર્યા પછી એડમિન રિવ્યૂ કરીને અપ્રૂવલ આપશે.</span>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200 mb-1">
                  Full Name (પૂરું નામ) <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="e.g. Ramesh Patel"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl py-2.5 pl-9 pr-3 text-xs font-semibold text-slate-900 dark:text-white"
                    required
                  />
                  <User className="w-3.5 h-3.5 text-blue-600 absolute left-3 top-3" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200 mb-1">
                    Mobile Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    maxLength={10}
                    placeholder="10-digit mobile"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl py-2.5 px-3 text-xs font-semibold text-slate-900 dark:text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200 mb-1">
                    Create Password / PIN <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="password"
                    placeholder="Min 4 characters"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl py-2.5 px-3 text-xs font-semibold text-slate-900 dark:text-white"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200 mb-1">
                  Business / Print Studio Name (optional)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="e.g. Patel Graphics / Studio"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl py-2.5 pl-9 pr-3 text-xs text-slate-900 dark:text-white"
                  />
                  <Building2 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200 mb-1">
                    City <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="e.g. Ahmedabad"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl py-2.5 pl-8 pr-3 text-xs text-slate-900 dark:text-white"
                      required
                    />
                    <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-3" />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200 mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    placeholder="Gujarat"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl py-2.5 px-3 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200 mb-1">
                    Email (optional)
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl py-2.5 pl-8 pr-3 text-xs text-slate-900 dark:text-white"
                    />
                    <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-3" />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200 mb-1">
                    Looking For
                  </label>
                  <select
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value as any)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl py-2.5 px-3 text-xs font-semibold text-slate-900 dark:text-white"
                  >
                    <option value="Printing">Custom Sheet Printing</option>
                    <option value="Commercial Bulk">Commercial Bulk Printing</option>
                    <option value="Both">Stickers, Labels &amp; Stationery</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 text-white font-extrabold py-3 px-4 rounded-xl text-xs shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer mt-1"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                <span>{loading ? 'Submitting...' : 'Submit Registration for Admin Approval'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { useAuth, adminFetch } from '../../context/AuthContext';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Layers,
  CreditCard,
  Wrench,
  CheckSquare,
  Truck,
  Palette,
  RefreshCw,
  BarChart3,
  Settings,
  ArrowLeft,
  Users,
  ShieldCheck,
  LogOut,
  Lock,
  KeyRound,
  Cpu,
  AlertTriangle,
  Database
} from 'lucide-react';

interface AdminLayoutProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  onExitAdmin: () => void;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  currentTab,
  onTabChange,
  onExitAdmin,
  children
}) => {
  const { logout, isAuthenticated, checkingSession, loginWithPassword } = useAuth();
  const [passwordInput, setPasswordInput] = useState('');
  const [emailInput, setEmailInput] = useState('admin@printshoppro.in');
  const [pinError, setPinError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [pendingUsersCount, setPendingUsersCount] = useState<number>(0);
  const [persistenceStatus, setPersistenceStatus] = useState<{
    persistent: boolean;
    backend: string;
    isVercel: boolean;
  } | null>(null);

  useEffect(() => {
    if (!isAuthenticated) return;
    adminFetch('/api/admin/users')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.counts?.pending !== undefined) {
          setPendingUsersCount(d.counts.pending);
        }
      })
      .catch(() => {});

    adminFetch('/api/admin/persistence-status')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.data) {
          setPersistenceStatus(d.data);
        }
      })
      .catch(() => {});
  }, [isAuthenticated, currentTab]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordInput.trim()) return;
    setSubmitting(true);
    setPinError(null);
    const res = await loginWithPassword(passwordInput, emailInput.trim() || 'admin@printshoppro.in');
    setSubmitting(false);
    if (res.success) {
      setPasswordInput('');
    } else {
      setPinError(res.error || 'Invalid studio credentials.');
    }
  };

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4 text-slate-300 text-sm font-semibold">
        Verifying Studio Admin Session...
      </div>
    );
  }

  // SECURE GATE: Server-verified Studio Admin Authentication
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4">
        <div className="bg-[#1E293B] border border-slate-700/80 rounded-3xl p-8 max-w-md w-full shadow-2xl text-center space-y-6 animate-scale-in">
          <div className="w-16 h-16 rounded-2xl p-1.5 bg-white border border-slate-700 ring-4 ring-blue-500/30 mx-auto shadow-xl flex items-center justify-center">
            <img src="/logo-mark.png" alt="Akshar PrintShop Pro" className="w-full h-full object-contain" />
          </div>

          <div>
            <span className="text-[11px] uppercase font-bold tracking-widest text-blue-300 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-600/40">
              Protected Studio Portal
            </span>
            <h2 className="font-serif text-2xl font-bold text-white mt-3">
              Akshar PrintShop Pro Administration
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Authorized studio owners &amp; staff only.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="text-left">
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                required
                className="w-full bg-[#0F172A] border border-slate-600 rounded-xl py-2.5 px-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="text-left">
              <label className="text-xs font-semibold text-slate-300 block mb-1.5 flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                <span>Studio Admin Password</span>
              </label>
              <input
                type="password"
                placeholder="Enter Studio Admin Password"
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  setPinError(null);
                }}
                autoFocus
                required
                className="w-full bg-[#0F172A] border border-slate-600 rounded-xl py-3 px-4 text-center text-base tracking-wider text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
              />
              {pinError && (
                <p className="text-xs text-rose-400 mt-2 font-medium text-center">
                  {pinError}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 text-white font-bold py-3 rounded-xl transition-all shadow-md cursor-pointer text-sm flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>{submitting ? 'Verifying...' : 'Unlock Studio Workspace'}</span>
            </button>
          </form>

          <div className="pt-2 border-t border-slate-700/60">
            <button
              type="button"
              onClick={onExitAdmin}
              className="text-xs text-slate-400 hover:text-white flex items-center justify-center gap-1.5 mx-auto transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-amber-400" />
              <span>Return to Storefront</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'users', label: 'User Approvals', icon: <Users className="w-4 h-4" />, badge: pendingUsersCount },
    { id: 'orders', label: 'Orders', icon: <ShoppingBag className="w-4 h-4" /> },
    { id: 'payments', label: 'Payments', icon: <CreditCard className="w-4 h-4" /> },
    { id: 'production', label: 'Production', icon: <Wrench className="w-4 h-4" /> },
    { id: 'qc', label: 'Quality Control', icon: <CheckSquare className="w-4 h-4" /> },
    { id: 'dispatch', label: 'Dispatch', icon: <Truck className="w-4 h-4" /> },
    { id: 'design', label: 'Design Proofs', icon: <Palette className="w-4 h-4" /> },
    { id: 'products', label: 'Products', icon: <Package className="w-4 h-4" /> },
    { id: 'software', label: 'Software Control', icon: <Cpu className="w-4 h-4" /> },
    { id: 'categories', label: 'Categories', icon: <Layers className="w-4 h-4" /> },
    { id: 'sync', label: 'Catalog Sync', icon: <RefreshCw className="w-4 h-4" /> },
    { id: 'reports', label: 'Reports & Profit', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings & Security', icon: <Settings className="w-4 h-4" /> }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 admin-light-surface flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#0F172A] text-slate-300 flex flex-col shrink-0 border-r border-slate-800">
        {/* Brand bar */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl p-1.5 bg-white border border-slate-700 ring-2 ring-blue-500/40 flex items-center justify-center shrink-0 shadow-md">
              <img src="/logo-mark.png" alt="Akshar PrintShop Pro Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="font-serif font-bold text-lg text-white tracking-tight">
                Akshar PrintShop
              </span>
              <span className="block text-[10px] text-amber-400 font-semibold uppercase tracking-wider">
                Studio Admin
              </span>
            </div>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <span className="flex items-center gap-3">
                  {item.icon}
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="bg-amber-500 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Return to Storefront */}
        <div className="p-3 border-t border-slate-800 space-y-2">
          <button
            type="button"
            onClick={onExitAdmin}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-amber-400" />
            <span>Customer Storefront</span>
          </button>

          <button
            type="button"
            onClick={() => {
              logout();
              onExitAdmin();
            }}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl hover:bg-rose-950/40 text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock &amp; Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="bg-white border-b border-slate-200 px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sticky top-0 z-30 shadow-xs">
          <div className="flex items-center gap-3">
            <h1 className="font-serif font-bold text-xl text-slate-900 capitalize">
              {currentTab === 'sync'
                ? 'Catalog Synchronization'
                : currentTab === 'users'
                ? 'User Registrations & Approvals'
                : currentTab.replace('-', ' ')}
            </h1>
          </div>

          {/* Verified Studio Admin Badge & Profile */}
          <div className="flex items-center gap-3">
            {persistenceStatus && (
              <div
                className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold shadow-xs ${
                  persistenceStatus.persistent
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-amber-50 border-amber-300 text-amber-900'
                }`}
                title={
                  persistenceStatus.persistent
                    ? `Permanent database active (${persistenceStatus.backend})`
                    : 'Vercel temporary /tmp storage — connect Upstash Redis / Vercel KV for permanent saves'
                }
              >
                <Database className="w-3.5 h-3.5" />
                <span>
                  {persistenceStatus.persistent
                    ? `DB: ${persistenceStatus.backend}`
                    : 'Temp Storage (/tmp)'}
                </span>
              </div>
            )}

            <div className="flex items-center gap-1.5 bg-blue-50 px-3 py-1.5 rounded-xl border border-blue-200/80 shadow-xs">
              <ShieldCheck className="w-4 h-4 text-blue-700" />
              <span className="text-xs font-bold text-blue-950">Secured Session</span>
            </div>

            <button
              type="button"
              onClick={() => {
                logout();
                onExitAdmin();
              }}
              className="p-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 border border-slate-200 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
              title="Lock and Return to Store"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Lock</span>
            </button>
          </div>
        </header>

        {/* Tab View Container */}
        <main className="flex-1 p-6 sm:p-8 overflow-y-auto space-y-6">
          {persistenceStatus && !persistenceStatus.persistent && (
            <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-950 shadow-xs">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-extrabold">
                  મહત્ત્વની નોંધ: Vercel પર હજી કાયમી ડેટાબેઝ (Upstash Redis / Vercel KV) કનેક્ટ નથી
                </p>
                <p className="leading-relaxed text-amber-900">
                  અત્યારે ફેરફારો Vercel ના હંગામી <code className="bg-amber-100 px-1 rounded">/tmp</code> સ્ટોરેજમાં સેવ થાય છે, જેથી થોડી વાર પછી સર્વર રિસ્ટાર્ટ થતાં Software Block, Print Prices કે User Approvals રીસેટ થઈ જાય છે. કાયમી સેવ માટે Vercel Dashboard → <strong>Storage</strong> → <strong>Create Upstash Redis (Free)</strong> કનેક્ટ કરીને Redeploy કરો — ત્યાર પછી બધા ફેરફાર 100% કાયમી રહેશે.
                </p>
              </div>
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
};

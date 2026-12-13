import React, { useState, useEffect } from 'react';
import { adminFetch } from '../../context/AuthContext';
import { CustomerUser } from '../../types';
import {
  Users,
  CheckCircle2,
  XCircle,
  Clock,
  Search,
  RefreshCw,
  Building2,
  MapPin,
  Phone,
  Mail,
  Trash2,
  MessageCircle,
  ShieldCheck
} from 'lucide-react';

export const UserApprovalsPanel: React.FC = () => {
  const [users, setUsers] = useState<CustomerUser[]>([]);
  const [counts, setCounts] = useState({ total: 0, pending: 0, approved: 0, rejected: 0 });
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await adminFetch('/api/admin/users');
      if (res.ok) {
        const data = await res.json();
        setUsers(data.data || []);
        if (data.counts) setCounts(data.counts);
      }
    } catch (err) {
      console.error('Failed to load users:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleStatusChange = async (user: CustomerUser, status: 'approved' | 'rejected' | 'pending') => {
    let note = '';
    if (status === 'rejected') {
      const promptRes = window.prompt(`Optional rejection note for ${user.name}:`, '');
      if (promptRes === null) return;
      note = promptRes;
    }

    setBusyId(user.id);
    try {
      const res = await adminFetch(`/api/admin/users/${encodeURIComponent(user.id)}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, approval_note: note })
      });
      if (res.ok) {
        await loadUsers();
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteUser = async (user: CustomerUser) => {
    if (!window.confirm(`Delete registered user "${user.name}" (+91 ${user.phone}) permanently?`)) {
      return;
    }
    setBusyId(user.id);
    try {
      const res = await adminFetch(`/api/admin/users/${encodeURIComponent(user.id)}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        await loadUsers();
      }
    } finally {
      setBusyId(null);
    }
  };

  const filtered = users.filter((u) => {
    const st = u.status || 'pending';
    if (filter !== 'all' && st !== filter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        (u.name || '').toLowerCase().includes(q) ||
        (u.phone || '').toLowerCase().includes(q) ||
        (u.business_name || '').toLowerCase().includes(q) ||
        (u.city || '').toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif font-bold text-2xl text-slate-900">
            User Registrations &amp; Approvals
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Review registration requests before users can view printing prices, place orders, or download software.
          </p>
        </div>

        <button
          type="button"
          onClick={loadUsers}
          className="inline-flex items-center gap-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer shadow-xs self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh List</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
          <div className="text-xs font-bold text-amber-800 flex items-center gap-1.5">
            <Clock className="w-4 h-4" /> Pending Review
          </div>
          <div className="text-2xl font-extrabold text-amber-950 mt-1">{counts.pending}</div>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
          <div className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> Approved Users
          </div>
          <div className="text-2xl font-extrabold text-emerald-950 mt-1">{counts.approved}</div>
        </div>
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4">
          <div className="text-xs font-bold text-rose-800 flex items-center gap-1.5">
            <XCircle className="w-4 h-4" /> Rejected
          </div>
          <div className="text-2xl font-extrabold text-rose-950 mt-1">{counts.rejected}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
            <Users className="w-4 h-4" /> Total Registered
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{counts.total}</div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(['all', 'pending', 'approved', 'rejected'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold capitalize cursor-pointer transition-colors ${
                filter === tab
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab === 'pending' ? `Pending (${counts.pending})` : tab}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search name, phone, city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Users List */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-xs text-slate-500">
          Loading registered users...
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
          <ShieldCheck className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="font-bold text-sm text-slate-800">No users in this view</h3>
          <p className="text-xs text-slate-500">
            New user registrations from the storefront will appear here for your approval.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((user) => {
            const st = user.status || 'pending';
            const cleanWa = String(user.phone || '').replace(/[^0-9]/g, '').slice(-10);
            return (
              <div
                key={user.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-extrabold text-base text-slate-900">{user.name}</h3>
                    <span
                      className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                        st === 'approved'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : st === 'rejected'
                          ? 'bg-rose-50 text-rose-700 border-rose-200'
                          : 'bg-amber-50 text-amber-800 border-amber-300'
                      }`}
                    >
                      {st}
                    </span>
                    {user.purpose && (
                      <span className="text-[11px] font-semibold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full border border-blue-200">
                        Needs: {user.purpose}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                    <span className="flex items-center gap-1 font-mono font-bold text-slate-800">
                      <Phone className="w-3.5 h-3.5 text-blue-600" /> +91 {user.phone}
                    </span>
                    {user.business_name && (
                      <span className="flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-slate-400" /> {user.business_name}
                      </span>
                    )}
                    {(user.city || user.state) && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" /> {[user.city, user.state].filter(Boolean).join(', ')}
                      </span>
                    )}
                    {user.email && (
                      <span className="flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-slate-400" /> {user.email}
                      </span>
                    )}
                  </div>

                  <div className="text-[11px] text-slate-400">
                    Registered: {user.created_at ? new Date(user.created_at).toLocaleString() : '—'}
                    {user.approval_note ? ` • Note: ${user.approval_note}` : ''}
                  </div>
                </div>

                {/* Action Controls */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {st !== 'approved' && (
                    <button
                      type="button"
                      disabled={busyId === user.id}
                      onClick={() => handleStatusChange(user, 'approved')}
                      className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer shadow-xs"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Approve User</span>
                    </button>
                  )}

                  {st !== 'rejected' && (
                    <button
                      type="button"
                      disabled={busyId === user.id}
                      onClick={() => handleStatusChange(user, 'rejected')}
                      className="inline-flex items-center gap-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold px-3.5 py-2.5 rounded-xl cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Reject</span>
                    </button>
                  )}

                  {st === 'approved' && (
                    <button
                      type="button"
                      disabled={busyId === user.id}
                      onClick={() => handleStatusChange(user, 'pending')}
                      className="inline-flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold px-3.5 py-2.5 rounded-xl cursor-pointer"
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>Set Pending</span>
                    </button>
                  )}

                  {cleanWa.length === 10 && (
                    <a
                      href={`https://wa.me/91${cleanWa}?text=${encodeURIComponent(
                        st === 'approved'
                          ? `Hello ${user.name}, your Akshar PrintShop Pro account has been APPROVED! You can now log in to view live printing prices, place orders, and download software tools: https://printshop-pro.vercel.app/`
                          : `Hello ${user.name}, thank you for registering at Akshar PrintShop Pro.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold px-3 py-2.5 rounded-xl"
                      title="Notify user on WhatsApp"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  )}

                  <button
                    type="button"
                    disabled={busyId === user.id}
                    onClick={() => handleDeleteUser(user)}
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 cursor-pointer"
                    title="Delete User"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

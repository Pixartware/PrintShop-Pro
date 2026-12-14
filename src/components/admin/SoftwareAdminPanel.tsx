import React, { useEffect, useMemo, useState } from 'react';
import { SOFTWARE_CATALOG } from '../../data/softwareCatalog';
import { adminFetch } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';
import { SoftwareControlsMap } from '../../types';
import { SoftwareCategory } from '../../types/software';
import {
  Cpu,
  Search,
  Eye,
  EyeOff,
  Download,
  Ban,
  CheckCircle2,
  RotateCcw,
  ExternalLink,
  Command,
  Monitor,
  Zap,
  ShieldAlert
} from 'lucide-react';

export const SoftwareAdminPanel: React.FC = () => {
  const { settings, updateSettingsCache } = useSettings();
  const [controls, setControls] = useState<SoftwareControlsMap>(() => settings.software_controls || {});
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<'all' | SoftwareCategory>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'visible' | 'hidden' | 'blocked'>('all');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [editingReasonId, setEditingReasonId] = useState<string | null>(null);
  const [reasonDraft, setReasonDraft] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const loadControls = async () => {
      try {
        const res = await fetch(`/api/software/controls?t=${Date.now()}`, { cache: 'no-store' });
        if (res.ok) {
          const json = await res.json();
          if (json?.data) {
            setControls(json.data);
            updateSettingsCache({ software_controls: json.data });
          }
        }
      } catch {
        // Ignore network glitch
      }
    };
    loadControls();
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 3000);
  };

  const updateControl = async (
    id: string,
    patch: { hidden?: boolean; downloadBlocked?: boolean; blockReason?: string },
    feedback: string
  ) => {
    setBusyId(id);
    try {
      const res = await adminFetch(`/api/admin/software/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch)
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setControls(json.data);
        updateSettingsCache({ software_controls: json.data });
        showToast(feedback);
      }
    } finally {
      setBusyId(null);
    }
  };

  const counts = useMemo(() => {
    let hidden = 0;
    let blocked = 0;
    SOFTWARE_CATALOG.forEach((item) => {
      const c = controls[item.id] || controls[item.slug];
      if (c?.hidden) hidden += 1;
      if (c?.downloadBlocked) blocked += 1;
    });
    return {
      total: SOFTWARE_CATALOG.length,
      visible: SOFTWARE_CATALOG.length - hidden,
      hidden,
      blocked
    };
  }, [controls]);

  const filtered = useMemo(() => {
    return SOFTWARE_CATALOG.filter((item) => {
      const c = controls[item.id] || controls[item.slug] || {};
      if (catFilter !== 'all' && item.category !== catFilter) return false;
      if (statusFilter === 'hidden' && !c.hidden) return false;
      if (statusFilter === 'visible' && c.hidden) return false;
      if (statusFilter === 'blocked' && !c.downloadBlocked) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.slug.toLowerCase().includes(q) ||
          item.subCategory.toLowerCase().includes(q) ||
          item.fileName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [controls, catFilter, statusFilter, search]);

  const renderCategoryIcon = (cat: SoftwareCategory) => {
    if (cat === 'Mac Apps') return <Command className="w-3.5 h-3.5 text-blue-600" />;
    if (cat === 'Windows Apps') return <Monitor className="w-3.5 h-3.5 text-indigo-600" />;
    return <Zap className="w-3.5 h-3.5 text-orange-500" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif font-bold text-2xl text-slate-900 flex items-center gap-2">
            <Cpu className="w-6 h-6 text-blue-600" />
            <span>Software Hub — Visibility &amp; Download Control</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            અહીંથી /software પેજ પરનું કોઈ પણ સોફ્ટવેર હટાવી (Hide) શકો છો અથવા તેનું ડાઉનલોડ બ્લોક (Block) કરી શકો છો.
          </p>
        </div>

        <a
          href="/software"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-4 py-2 rounded-xl shrink-0"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Open /software Page</span>
        </a>
      </div>

      {toast && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <div className="text-[11px] font-bold uppercase text-slate-400">Total Software</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{counts.total}</div>
        </div>
        <div className="bg-emerald-50/60 rounded-2xl border border-emerald-200 p-4">
          <div className="text-[11px] font-bold uppercase text-emerald-700">Visible on Website</div>
          <div className="text-2xl font-extrabold text-emerald-900 mt-1">{counts.visible}</div>
        </div>
        <div className="bg-rose-50/70 rounded-2xl border border-rose-200 p-4">
          <div className="text-[11px] font-bold uppercase text-rose-700">Download Blocked</div>
          <div className="text-2xl font-extrabold text-rose-900 mt-1">{counts.blocked}</div>
        </div>
        <div className="bg-slate-100 rounded-2xl border border-slate-300 p-4">
          <div className="text-[11px] font-bold uppercase text-slate-600">Hidden / Removed</div>
          <div className="text-2xl font-extrabold text-slate-800 mt-1">{counts.hidden}</div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(['all', 'Mac Apps', 'Windows Apps', 'Mac Quick Actions'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                catFilter === cat
                  ? 'bg-slate-900 text-white border-transparent'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat === 'all' ? 'All Categories' : cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700"
          >
            <option value="all">All Status</option>
            <option value="visible">Visible Only</option>
            <option value="blocked">Download Blocked Only</option>
            <option value="hidden">Hidden / Removed Only</option>
          </select>

          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search software name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 text-slate-900 placeholder:text-slate-400 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs"
            />
          </div>
        </div>
      </div>

      {/* Software Control Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[10px] font-bold tracking-wider">
                <th className="py-3 px-4">Software / Tool</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Package</th>
                <th className="py-3 px-4">Website Visibility</th>
                <th className="py-3 px-4">Download Access</th>
                <th className="py-3 px-4 text-right">Reset</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item) => {
                const ctrl = controls[item.id] || controls[item.slug] || {};
                const isHidden = Boolean(ctrl.hidden);
                const isBlocked = Boolean(ctrl.downloadBlocked);
                const isBusy = busyId === item.id;
                const thumb = item.screenshots?.[0]?.url || item.iconUrl;

                return (
                  <React.Fragment key={item.id}>
                    <tr className={`transition-colors ${isHidden ? 'bg-slate-100/80 opacity-75' : 'hover:bg-slate-50/70'}`}>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={thumb}
                            alt={item.name}
                            className="w-12 h-8 rounded-lg object-cover border border-slate-200 bg-slate-900 shrink-0"
                          />
                          <div className="min-w-0">
                            <span className="font-bold text-slate-900 block truncate max-w-[220px]">
                              {item.name}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              /software/{item.slug}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold">
                          {renderCategoryIcon(item.category)}
                          <span>{item.category}</span>
                        </div>
                      </td>

                      <td className="py-3 px-4 text-slate-600">
                        <span className="font-bold text-slate-800">{item.fileFormat}</span> • {item.fileSizeText}
                        <span className="block text-[10px] text-slate-400">v{item.version}</span>
                      </td>

                      <td className="py-3 px-4">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            updateControl(
                              item.id,
                              { hidden: !isHidden },
                              !isHidden
                                ? `"${item.name}" સાઇટ પરથી હટાવી (Hide) દીધું.`
                                : `"${item.name}" ફરી સાઇટ પર લાઈવ કર્યું.`
                            )
                          }
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-all ${
                            isHidden
                              ? 'bg-slate-800 text-white border-slate-900 hover:bg-slate-700'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                          }`}
                        >
                          {isHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          <span>{isHidden ? 'Hidden (Removed)' : 'Visible on Site'}</span>
                        </button>
                      </td>

                      <td className="py-3 px-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              updateControl(
                                item.id,
                                { downloadBlocked: !isBlocked },
                                !isBlocked
                                  ? `"${item.name}" નું ડાઉનલોડ બ્લોક કરી દીધું.`
                                  : `"${item.name}" નું ડાઉનલોડ ચાલુ કરી દીધું.`
                              )
                            }
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-all ${
                              isBlocked
                                ? 'bg-rose-600 text-white border-rose-700 hover:bg-rose-700'
                                : 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100'
                            }`}
                          >
                            {isBlocked ? <Ban className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                            <span>{isBlocked ? 'Download Blocked' : 'Download Allowed'}</span>
                          </button>

                          {isBlocked && (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingReasonId(editingReasonId === item.id ? null : item.id);
                                setReasonDraft(ctrl.blockReason || '');
                              }}
                              className="text-[11px] font-semibold text-rose-700 underline hover:text-rose-900 cursor-pointer"
                            >
                              {ctrl.blockReason ? 'Edit Note' : '+ Add Block Note'}
                            </button>
                          )}
                        </div>
                      </td>

                      <td className="py-3 px-4 text-right">
                        {(isHidden || isBlocked) && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              updateControl(
                                item.id,
                                { hidden: false, downloadBlocked: false, blockReason: '' },
                                `"${item.name}" માટે બધા પ્રતિબંધ દૂર કર્યા.`
                              )
                            }
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-lg cursor-pointer"
                            title="Restore Visible & Downloadable"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Restore</span>
                          </button>
                        )}
                      </td>
                    </tr>

                    {editingReasonId === item.id && (
                      <tr className="bg-rose-50/50">
                        <td colSpan={6} className="py-3 px-4">
                          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                            <div className="flex items-center gap-1.5 text-rose-700 font-bold shrink-0">
                              <ShieldAlert className="w-4 h-4" />
                              <span>Block Message shown to Users:</span>
                            </div>
                            <input
                              type="text"
                              value={reasonDraft}
                              onChange={(e) => setReasonDraft(e.target.value)}
                              placeholder="e.g. આ સોફ્ટવેર અપડેટ માટે હાલમાં બંધ રાખ્યું છે."
                              className="flex-1 bg-white text-slate-900 placeholder:text-slate-400 border border-rose-300 rounded-xl px-3 py-1.5 text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                updateControl(
                                  item.id,
                                  { blockReason: reasonDraft },
                                  `"${item.name}" નો બ્લોક મેસેજ સેવ કર્યો.`
                                );
                                setEditingReasonId(null);
                              }}
                              className="px-4 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                            >
                              Save Note
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

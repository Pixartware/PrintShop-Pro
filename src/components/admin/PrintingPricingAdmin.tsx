import React, { useEffect, useState } from 'react';
import { adminFetch } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';
import {
  PrintingConfig,
  PrintingMediaOption,
  PrintingSizeOption,
  PrintingExtraService
} from '../../types';
import { DEFAULT_PRINTING_CONFIG } from '../storefront/PrintingServiceCustomizer';
import {
  Printer,
  Plus,
  Trash2,
  Save,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertCircle,
  Layers,
  Scissors,
  Sparkles,
  Eye,
  EyeOff
} from 'lucide-react';

export const PrintingPricingAdmin: React.FC = () => {
  const { settings, updateSettingsCache } = useSettings();
  const [config, setConfig] = useState<PrintingConfig>(() =>
    JSON.parse(JSON.stringify(settings.printing_config || DEFAULT_PRINTING_CONFIG))
  );
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // New Media quick form
  const [showNewMediaForm, setShowNewMediaForm] = useState(false);
  const [newMediaName, setNewMediaName] = useState('');
  const [newMediaTagline, setNewMediaTagline] = useState('');
  const [newMediaDesc, setNewMediaDesc] = useState('');
  const [newMediaBaseCost, setNewMediaBaseCost] = useState<number>(15);
  const [newMediaLamCost, setNewMediaLamCost] = useState<string>('4.5');
  const [newMediaCutCost, setNewMediaCutCost] = useState<string>('');

  // New Extra Service quick form
  const [newSvcName, setNewSvcName] = useState('');
  const [newSvcDesc, setNewSvcDesc] = useState('');
  const [newSvcPrice, setNewSvcPrice] = useState<number>(5);
  const [newSvcMode, setNewSvcMode] = useState<'per_sheet' | 'per_order' | 'per_qty'>('per_sheet');

  useEffect(() => {
    const loadLatest = async () => {
      try {
        const res = await adminFetch('/api/printing-config');
        if (res.ok) {
          const json = await res.json();
          if (json?.data) {
            setConfig(JSON.parse(JSON.stringify(json.data)));
            setHasChanges(false);
          }
        }
      } catch {
        // Fallback to settings context
      }
    };
    loadLatest();
  }, []);

  const markDirty = (updater: (prev: PrintingConfig) => PrintingConfig) => {
    setConfig((prev) => updater(prev));
    setHasChanges(true);
    setStatusMsg(null);
  };

  const handleSaveAll = async () => {
    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await adminFetch('/api/printing-config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setStatusMsg({ type: 'err', text: json.error || 'Failed to save pricing configuration.' });
      } else {
        setConfig(json.data);
        updateSettingsCache({ printing_config: json.data });
        setHasChanges(false);
        setStatusMsg({
          type: 'ok',
          text: 'બધા પ્રિન્ટિંગ ભાવ, પેપર, લેમિનેશન, કટિંગ અને નવી સર્વિસ સફળતાપૂર્વક સેવ થઈ ગયા છે!'
        });
      }
    } catch (err: any) {
      setStatusMsg({ type: 'err', text: err?.message || 'Network error while saving pricing.' });
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefaults = () => {
    if (!confirm('Reset all Commercial Digital Sheet Printing media, sizes, and services to factory defaults?')) {
      return;
    }
    setConfig(JSON.parse(JSON.stringify(DEFAULT_PRINTING_CONFIG)));
    setHasChanges(true);
    setStatusMsg(null);
  };

  const updateMediaField = (mIdx: number, patch: Partial<PrintingMediaOption>) => {
    markDirty((prev) => ({
      ...prev,
      mediaList: prev.mediaList.map((m, idx) => (idx === mIdx ? { ...m, ...patch } : m))
    }));
  };

  const updateSizeField = (mIdx: number, sIdx: number, patch: Partial<PrintingSizeOption>) => {
    markDirty((prev) => ({
      ...prev,
      mediaList: prev.mediaList.map((m, idx) => {
        if (idx !== mIdx) return m;
        return {
          ...m,
          sizes: m.sizes.map((sz, i) => (i === sIdx ? { ...sz, ...patch } : sz))
        };
      })
    }));
  };

  const addSizeRow = (mIdx: number) => {
    markDirty((prev) => ({
      ...prev,
      mediaList: prev.mediaList.map((m, idx) => {
        if (idx !== mIdx) return m;
        return {
          ...m,
          sizes: [
            ...m.sizes,
            { name: '12x18 (Custom)', baseCost: 15, lamination: 4.5, cutting: null }
          ]
        };
      })
    }));
  };

  const removeSizeRow = (mIdx: number, sIdx: number) => {
    markDirty((prev) => ({
      ...prev,
      mediaList: prev.mediaList.map((m, idx) => {
        if (idx !== mIdx) return m;
        if (m.sizes.length <= 1) return m;
        return { ...m, sizes: m.sizes.filter((_, i) => i !== sIdx) };
      })
    }));
  };

  const removeMedia = (mIdx: number) => {
    const target = config.mediaList[mIdx];
    if (!confirm(`Delete media "${target?.media}"?`)) return;
    markDirty((prev) => ({
      ...prev,
      mediaList: prev.mediaList.filter((_, idx) => idx !== mIdx)
    }));
    if (expandedIndex === mIdx) setExpandedIndex(null);
  };

  const handleAddMedia = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = newMediaName.trim();
    if (!cleanName) return;

    const lamVal = newMediaLamCost.trim() === '' ? null : Math.max(0, Number(newMediaLamCost) || 0);
    const cutVal = newMediaCutCost.trim() === '' ? null : Math.max(0, Number(newMediaCutCost) || 0);

    const newItem: PrintingMediaOption = {
      media: cleanName,
      tagline: newMediaTagline.trim() || 'Custom studio print media',
      desc: newMediaDesc.trim() || `${cleanName} commercial digital print substrate.`,
      active: true,
      sizes: [
        {
          name: '12x18 (Single)',
          baseCost: Math.max(0, Number(newMediaBaseCost) || 0),
          lamination: lamVal,
          cutting: cutVal
        },
        {
          name: '13x19 (Single)',
          baseCost: Math.max(0, Number(newMediaBaseCost) || 0) + 2,
          lamination: lamVal !== null ? Number((lamVal + 0.25).toFixed(2)) : null,
          cutting: cutVal !== null ? Number((cutVal + 1).toFixed(2)) : null
        }
      ]
    };

    markDirty((prev) => ({
      ...prev,
      mediaList: [...prev.mediaList, newItem]
    }));
    setExpandedIndex(config.mediaList.length);
    setNewMediaName('');
    setNewMediaTagline('');
    setNewMediaDesc('');
    setShowNewMediaForm(false);
  };

  const handleAddExtraService = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newSvcName.trim();
    if (!clean) return;
    const svc: PrintingExtraService = {
      id: `svc-${Date.now()}`,
      name: clean,
      description: newSvcDesc.trim() || 'Custom finishing or print add-on service.',
      price: Math.max(0, Number(newSvcPrice) || 0),
      pricingMode: newSvcMode,
      active: true,
      badgeColor: 'indigo'
    };
    markDirty((prev) => ({
      ...prev,
      extraServices: [...(prev.extraServices || []), svc]
    }));
    setNewSvcName('');
    setNewSvcDesc('');
    setNewSvcPrice(5);
  };

  const updateExtraService = (id: string, patch: Partial<PrintingExtraService>) => {
    markDirty((prev) => ({
      ...prev,
      extraServices: (prev.extraServices || []).map((s) => (s.id === id ? { ...s, ...patch } : s))
    }));
  };

  const removeExtraService = (id: string) => {
    markDirty((prev) => ({
      ...prev,
      extraServices: (prev.extraServices || []).filter((s) => s.id !== id)
    }));
  };

  return (
    <div className="space-y-6">
      {/* Top Sticky Save Header */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Printer className="w-5 h-5 text-blue-600" />
            <h3 className="font-serif font-bold text-xl text-slate-900">
              Commercial Digital Sheet Printing — Pricing, Media &amp; Services
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            દરેક પેપર (GSM), સ્ટીકર શીટ, સાઈઝ, લેમિનેશન, હાફ-કટ અને કસ્ટમ સર્વિસના ભાવ અહીંથી સેટ કરો અને નવી મીડિયા કે સર્વિસ ઉમેરો.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowNewMediaForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Paper / Media</span>
          </button>

          <button
            type="button"
            onClick={handleResetDefaults}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            onClick={handleSaveAll}
            disabled={saving}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white shadow-sm cursor-pointer transition-all ${
              hasChanges
                ? 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 animate-pulse'
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700'
            } disabled:opacity-60`}
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : hasChanges ? 'Save Unsaved Changes' : 'Save All Print Prices'}</span>
          </button>
        </div>
      </div>

      {statusMsg && (
        <div
          className={`p-4 rounded-2xl border text-xs font-bold flex items-center gap-2 ${
            statusMsg.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          {statusMsg.type === 'ok' ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Quick Add New Media / Paper Panel */}
      {showNewMediaForm && (
        <form
          onSubmit={handleAddMedia}
          className="bg-blue-50/70 rounded-3xl border border-blue-200 p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm text-blue-950 flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-600" />
              <span>Add New Paper / Substrate / Sticker Media</span>
            </h4>
            <button
              type="button"
              onClick={() => setShowNewMediaForm(false)}
              className="text-xs text-slate-500 hover:text-slate-800 font-semibold cursor-pointer"
            >
              Close
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Media Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. 400 Gsm Texture / Metallic Gold"
                value={newMediaName}
                onChange={(e) => setNewMediaName(e.target.value)}
                className="w-full bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 rounded-xl px-3 py-2 font-semibold"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Short Tagline</label>
              <input
                type="text"
                placeholder="e.g. Luxury textured wedding cardstock"
                value={newMediaTagline}
                onChange={(e) => setNewMediaTagline(e.target.value)}
                className="w-full bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 rounded-xl px-3 py-2"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">12x18 Base Print Cost (₹)</label>
              <input
                type="number"
                step="0.25"
                min="0"
                value={newMediaBaseCost}
                onChange={(e) => setNewMediaBaseCost(Number(e.target.value))}
                className="w-full bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 rounded-xl px-3 py-2 font-bold"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Lamination ₹ (Blank = N/A)</label>
              <input
                type="number"
                step="0.25"
                min="0"
                placeholder="e.g. 4.5 or leave blank"
                value={newMediaLamCost}
                onChange={(e) => setNewMediaLamCost(e.target.value)}
                className="w-full bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 rounded-xl px-3 py-2"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Sticker Half-Cut ₹ (Blank = N/A)</label>
              <input
                type="number"
                step="0.25"
                min="0"
                placeholder="e.g. 8 or leave blank"
                value={newMediaCutCost}
                onChange={(e) => setNewMediaCutCost(e.target.value)}
                className="w-full bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 rounded-xl px-3 py-2"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Description</label>
              <input
                type="text"
                placeholder="Ideal for invitations, labels, packaging..."
                value={newMediaDesc}
                onChange={(e) => setNewMediaDesc(e.target.value)}
                className="w-full bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 rounded-xl px-3 py-2"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
            >
              + Add Media to Pricing Matrix
            </button>
          </div>
        </form>
      )}

      {/* Section 1: Media & Sizes Matrix */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h4 className="font-bold text-sm text-slate-800 uppercase tracking-wider">
            1. Print Media, Paper GSM, Sticker Sheets &amp; Sheet Size Pricing ({config.mediaList.length})
          </h4>
          <span className="text-[11px] text-slate-500">
            Click any media row to expand &amp; edit all sheet sizes, lamination &amp; cutting rates
          </span>
        </div>

        {config.mediaList.map((mediaItem, mIdx) => {
          const isOpen = expandedIndex === mIdx;
          const isActive = mediaItem.active !== false;
          const minPrice = mediaItem.sizes.length > 0 ? Math.min(...mediaItem.sizes.map((s) => s.baseCost)) : 0;
          const maxPrice = mediaItem.sizes.length > 0 ? Math.max(...mediaItem.sizes.map((s) => s.baseCost)) : 0;
          const lamPrices = mediaItem.sizes.map((s) => s.lamination).filter((v): v is number => v !== null && v !== undefined);
          const cutPrices = mediaItem.sizes.map((s) => s.cutting).filter((v): v is number => v !== null && v !== undefined);

          return (
            <div
              key={`${mediaItem.media}-${mIdx}`}
              className={`bg-white rounded-2xl border transition-all overflow-hidden ${
                isActive ? 'border-slate-200 shadow-xs' : 'border-slate-200/70 opacity-70 bg-slate-50'
              }`}
            >
              {/* Accordion Header */}
              <div
                onClick={() => setExpandedIndex(isOpen ? null : mIdx)}
                className="p-4 flex flex-wrap items-center justify-between gap-3 cursor-pointer hover:bg-slate-50/80"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 font-bold text-xs flex items-center justify-center shrink-0">
                    {mIdx + 1}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-sm text-slate-900">{mediaItem.media}</span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        {mediaItem.sizes.length} sizes
                      </span>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        ₹{minPrice === maxPrice ? minPrice : `${minPrice} – ₹${maxPrice}`} / sheet
                      </span>
                      {lamPrices.length > 0 && (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                          Lam: ₹{Math.min(...lamPrices)}{Math.min(...lamPrices) !== Math.max(...lamPrices) ? `–₹${Math.max(...lamPrices)}` : ''}
                        </span>
                      )}
                      {cutPrices.length > 0 && (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200">
                          Half Cut: ₹{Math.min(...cutPrices)}{Math.min(...cutPrices) !== Math.max(...cutPrices) ? `–₹${Math.max(...cutPrices)}` : ''}
                        </span>
                      )}
                      {!isActive && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">
                          Hidden from Storefront
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 truncate">{mediaItem.tagline}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    onClick={() => updateMediaField(mIdx, { active: !isActive })}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer ${
                      isActive
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                        : 'bg-slate-100 text-slate-600 border-slate-300 hover:bg-slate-200'
                    }`}
                    title={isActive ? 'Visible on website (click to hide)' : 'Hidden from website (click to show)'}
                  >
                    {isActive ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span>{isActive ? 'Active' : 'Hidden'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => removeMedia(mIdx)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                    title="Delete Media"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setExpandedIndex(isOpen ? null : mIdx)}
                    className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                  >
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Expanded Matrix Editor */}
              {isOpen && (
                <div className="p-4 pt-2 border-t border-slate-100 bg-slate-50/50 space-y-4">
                  {/* Media Metadata Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Media Label</label>
                      <input
                        type="text"
                        value={mediaItem.media}
                        onChange={(e) => updateMediaField(mIdx, { media: e.target.value })}
                        className="w-full bg-white text-slate-900 border border-slate-300 rounded-xl px-3 py-2 font-bold"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Tagline</label>
                      <input
                        type="text"
                        value={mediaItem.tagline}
                        onChange={(e) => updateMediaField(mIdx, { tagline: e.target.value })}
                        className="w-full bg-white text-slate-900 border border-slate-300 rounded-xl px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Description</label>
                      <input
                        type="text"
                        value={mediaItem.desc}
                        onChange={(e) => updateMediaField(mIdx, { desc: e.target.value })}
                        className="w-full bg-white text-slate-900 border border-slate-300 rounded-xl px-3 py-2"
                      />
                    </div>
                  </div>

                  {/* Sizes Table */}
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[10px] font-bold">
                          <th className="py-2.5 px-3">Sheet Size &amp; Side</th>
                          <th className="py-2.5 px-3">Print Base Price (₹/sheet)</th>
                          <th className="py-2.5 px-3">Thermal Lamination (₹/sheet)</th>
                          <th className="py-2.5 px-3">Sticker Half-Cut (₹/sheet)</th>
                          <th className="py-2.5 px-3 text-right">Row</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {mediaItem.sizes.map((sz, sIdx) => {
                          const hasLam = sz.lamination !== null && sz.lamination !== undefined;
                          const hasCut = sz.cutting !== null && sz.cutting !== undefined;
                          return (
                            <tr key={sIdx} className="hover:bg-slate-50/70">
                              <td className="py-2.5 px-3">
                                <input
                                  type="text"
                                  value={sz.name}
                                  onChange={(e) => updateSizeField(mIdx, sIdx, { name: e.target.value })}
                                  className="w-full min-w-[150px] bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 font-semibold text-slate-900"
                                />
                              </td>
                              <td className="py-2.5 px-3">
                                <div className="flex items-center gap-1">
                                  <span className="text-slate-400 font-bold">₹</span>
                                  <input
                                    type="number"
                                    step="0.25"
                                    min="0"
                                    value={sz.baseCost}
                                    onChange={(e) =>
                                      updateSizeField(mIdx, sIdx, { baseCost: Math.max(0, Number(e.target.value) || 0) })
                                    }
                                    className="w-24 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 font-bold text-blue-700"
                                  />
                                </div>
                              </td>
                              <td className="py-2.5 px-3">
                                <div className="flex items-center gap-2">
                                  <input
                                    type="checkbox"
                                    checked={hasLam}
                                    onChange={(e) =>
                                      updateSizeField(mIdx, sIdx, { lamination: e.target.checked ? 4.5 : null })
                                    }
                                    className="rounded text-blue-600 cursor-pointer"
                                    title="Enable Lamination for this size"
                                  />
                                  {hasLam ? (
                                    <div className="flex items-center gap-1">
                                      <span className="text-slate-400">₹</span>
                                      <input
                                        type="number"
                                        step="0.25"
                                        min="0"
                                        value={sz.lamination ?? 0}
                                        onChange={(e) =>
                                          updateSizeField(mIdx, sIdx, {
                                            lamination: Math.max(0, Number(e.target.value) || 0)
                                          })
                                        }
                                        className="w-20 bg-white border border-slate-300 rounded-lg px-2 py-1 font-bold text-slate-800"
                                      />
                                    </div>
                                  ) : (
                                    <span className="text-[11px] text-slate-400 italic">N/A (Disabled)</span>
                                  )}
                                </div>
                              </td>
                              <td className="py-2.5 px-3">
                                <div className="flex items-center gap-2">
                                  <input
                                    type="checkbox"
                                    checked={hasCut}
                                    onChange={(e) =>
                                      updateSizeField(mIdx, sIdx, { cutting: e.target.checked ? 8 : null })
                                    }
                                    className="rounded text-orange-600 cursor-pointer"
                                    title="Enable Sticker Half-Cut for this size"
                                  />
                                  {hasCut ? (
                                    <div className="flex items-center gap-1">
                                      <span className="text-slate-400">₹</span>
                                      <input
                                        type="number"
                                        step="0.25"
                                        min="0"
                                        value={sz.cutting ?? 0}
                                        onChange={(e) =>
                                          updateSizeField(mIdx, sIdx, {
                                            cutting: Math.max(0, Number(e.target.value) || 0)
                                          })
                                        }
                                        className="w-20 bg-white border border-slate-300 rounded-lg px-2 py-1 font-bold text-orange-700"
                                      />
                                    </div>
                                  ) : (
                                    <span className="text-[11px] text-slate-400 italic">N/A (Disabled)</span>
                                  )}
                                </div>
                              </td>
                              <td className="py-2.5 px-3 text-right">
                                <button
                                  type="button"
                                  disabled={mediaItem.sizes.length <= 1}
                                  onClick={() => removeSizeRow(mIdx, sIdx)}
                                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 disabled:opacity-30 cursor-pointer"
                                  title="Remove Size Row"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => addSizeRow(mIdx)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-3 py-1.5 rounded-xl cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Size / Side to {mediaItem.media}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Section 2: Full Cut & Creasing + Additional Services */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div className="flex items-center gap-2.5">
          <Scissors className="w-5 h-5 text-indigo-600" />
          <div>
            <h4 className="font-bold text-base text-slate-900">
              2. Cutting, Creasing &amp; Custom Post-Press Services
            </h4>
            <p className="text-xs text-slate-500">
              Full Cut &amp; Creasing નો ભાવ બદલો અથવા Round Corner Cut, Gold Foil, Binding, Express Print જેવી નવી સર્વિસ ઉમેરો.
            </p>
          </div>
        </div>

        {/* Sticker Half-Cut (Kiss Cut) Global Quick Editor */}
        {(() => {
          const cutRates = config.mediaList
            .flatMap((m) => m.sizes.map((s) => s.cutting))
            .filter((v): v is number => v !== null && v !== undefined);
          const currentHalfCutRate = cutRates.length > 0 ? cutRates[0] : 8;

          return (
            <div className="p-4 rounded-2xl border border-orange-200 bg-orange-50/50 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-extrabold text-orange-950 block">
                    Half Cut (Sticker Kiss Cut) — Quick Rate &amp; Media Toggle
                  </span>
                  <span className="text-[11px] text-orange-800/80">
                    અહીંથી Half Cut નો ભાવ બદલશો એટલે બધા Half-Cut સપોર્ટેડ મીડિયા (Sticker Sheet, Opaque/Transparent વગેરે) માં તરત લાગુ થઈ જશે.
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-bold text-slate-700">Half Cut Price (₹/sheet):</span>
                  <input
                    type="number"
                    step="0.25"
                    min="0"
                    value={currentHalfCutRate}
                    onChange={(e) => {
                      const nextRate = Math.max(0, Number(e.target.value) || 0);
                      markDirty((prev) => ({
                        ...prev,
                        mediaList: prev.mediaList.map((m) => ({
                          ...m,
                          sizes: m.sizes.map((sz) =>
                            sz.cutting !== null && sz.cutting !== undefined
                              ? { ...sz, cutting: nextRate }
                              : sz
                          )
                        }))
                      }));
                    }}
                    className="w-24 bg-white border border-orange-300 rounded-xl px-2.5 py-1.5 font-bold text-orange-700"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-[11px] font-bold text-slate-600 mr-1">Enabled On Media:</span>
                {config.mediaList.map((m, mIdx) => {
                  const enabledOnMedia = m.sizes.some((sz) => sz.cutting !== null && sz.cutting !== undefined);
                  return (
                    <label
                      key={`${m.media}-hc-${mIdx}`}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border cursor-pointer transition-all ${
                        enabledOnMedia
                          ? 'bg-orange-100 text-orange-900 border-orange-300'
                          : 'bg-white text-slate-500 border-slate-200 hover:border-orange-200'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={enabledOnMedia}
                        onChange={(e) => {
                          const enable = e.target.checked;
                          markDirty((prev) => ({
                            ...prev,
                            mediaList: prev.mediaList.map((item, idx) =>
                              idx !== mIdx
                                ? item
                                : {
                                    ...item,
                                    sizes: item.sizes.map((sz) => ({
                                      ...sz,
                                      cutting: enable ? currentHalfCutRate : null
                                    }))
                                  }
                            )
                          }));
                        }}
                        className="rounded text-orange-600"
                      />
                      <span>{m.media}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* Full Cut & Creasing Global Row */}
        <div className="p-4 rounded-2xl border border-indigo-200 bg-indigo-50/40 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-xs font-bold text-indigo-950 cursor-pointer">
              <input
                type="checkbox"
                checked={config.fullCutCreasingActive !== false}
                onChange={(e) =>
                  markDirty((prev) => ({ ...prev, fullCutCreasingActive: e.target.checked }))
                }
                className="rounded text-indigo-600"
              />
              <span>Enable Built-in Full Cut &amp; Creasing / Scoring Option</span>
            </label>
            <div className="flex items-center gap-2 text-xs">
              <span className="font-bold text-slate-700">Rate per Sheet (₹):</span>
              <input
                type="number"
                step="0.25"
                min="0"
                value={config.fullCutCreasingPrice ?? 10}
                onChange={(e) =>
                  markDirty((prev) => ({
                    ...prev,
                    fullCutCreasingPrice: Math.max(0, Number(e.target.value) || 0)
                  }))
                }
                className="w-24 bg-white border border-slate-300 rounded-xl px-2.5 py-1.5 font-bold text-indigo-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <input
              type="text"
              value={config.fullCutCreasingLabel || ''}
              onChange={(e) => markDirty((prev) => ({ ...prev, fullCutCreasingLabel: e.target.value }))}
              placeholder="Service label"
              className="bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 rounded-xl px-3 py-2 font-semibold"
            />
            <input
              type="text"
              value={config.fullCutCreasingDesc || ''}
              onChange={(e) => markDirty((prev) => ({ ...prev, fullCutCreasingDesc: e.target.value }))}
              placeholder="Service description"
              className="bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 rounded-xl px-3 py-2"
            />
          </div>
        </div>

        {/* Custom Extra Services List */}
        {(config.extraServices || []).length > 0 && (
          <div className="space-y-2.5">
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Custom Added Services ({config.extraServices.length})
            </h5>
            {config.extraServices.map((svc) => (
              <div
                key={svc.id}
                className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center text-xs"
              >
                <div className="md:col-span-3">
                  <input
                    type="text"
                    value={svc.name}
                    onChange={(e) => updateExtraService(svc.id, { name: e.target.value })}
                    className="w-full bg-white text-slate-900 border border-slate-300 rounded-xl px-2.5 py-1.5 font-bold"
                  />
                </div>
                <div className="md:col-span-4">
                  <input
                    type="text"
                    value={svc.description}
                    onChange={(e) => updateExtraService(svc.id, { description: e.target.value })}
                    placeholder="Description"
                    className="w-full bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 rounded-xl px-2.5 py-1.5"
                  />
                </div>
                <div className="md:col-span-2 flex items-center gap-1">
                  <span className="text-slate-400 font-bold">₹</span>
                  <input
                    type="number"
                    step="0.25"
                    min="0"
                    value={svc.price}
                    onChange={(e) =>
                      updateExtraService(svc.id, { price: Math.max(0, Number(e.target.value) || 0) })
                    }
                    className="w-full bg-white border border-slate-300 rounded-xl px-2.5 py-1.5 font-bold text-blue-700"
                  />
                </div>
                <div className="md:col-span-2">
                  <select
                    value={svc.pricingMode || 'per_sheet'}
                    onChange={(e) =>
                      updateExtraService(svc.id, {
                        pricingMode: (['per_order', 'per_qty'].includes(e.target.value) ? e.target.value : 'per_sheet') as any
                      })
                    }
                    className="w-full bg-white text-slate-900 border border-slate-300 rounded-xl px-2 py-1.5 font-semibold"
                  >
                    <option value="per_sheet">Per Sheet</option>
                    <option value="per_order">Flat / Order</option>
                    <option value="per_qty">Custom Qty (₹ × Qty)</option>
                  </select>
                </div>
                <div className="md:col-span-1 flex items-center justify-end gap-1.5">
                  <input
                    type="checkbox"
                    checked={svc.active !== false}
                    onChange={(e) => updateExtraService(svc.id, { active: e.target.checked })}
                    className="rounded text-emerald-600 cursor-pointer"
                    title="Enable / Disable Service"
                  />
                  <button
                    type="button"
                    onClick={() => removeExtraService(svc.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg cursor-pointer"
                    title="Delete Service"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add New Extra Service Form */}
        <form
          onSubmit={handleAddExtraService}
          className="p-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 space-y-3"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span>Add New Finishing / Cutting / Printing Service</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 text-xs items-end">
            <div className="lg:col-span-3">
              <label className="block font-semibold text-slate-600 mb-1">Service Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Round Corner Cutting"
                value={newSvcName}
                onChange={(e) => setNewSvcName(e.target.value)}
                className="w-full bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 rounded-xl px-3 py-2 font-semibold"
              />
            </div>
            <div className="lg:col-span-4">
              <label className="block font-semibold text-slate-600 mb-1">Details</label>
              <input
                type="text"
                placeholder="e.g. Smooth 4mm corner die trim per sheet"
                value={newSvcDesc}
                onChange={(e) => setNewSvcDesc(e.target.value)}
                className="w-full bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 rounded-xl px-3 py-2"
              />
            </div>
            <div className="lg:col-span-2">
              <label className="block font-semibold text-slate-600 mb-1">Price (₹)</label>
              <input
                type="number"
                step="0.25"
                min="0"
                value={newSvcPrice}
                onChange={(e) => setNewSvcPrice(Number(e.target.value))}
                className="w-full bg-white text-slate-900 border border-slate-300 rounded-xl px-3 py-2 font-bold"
              />
            </div>
            <div className="lg:col-span-2">
              <label className="block font-semibold text-slate-600 mb-1">Charge Mode</label>
              <select
                value={newSvcMode}
                onChange={(e) => setNewSvcMode((['per_order', 'per_qty'].includes(e.target.value) ? e.target.value : 'per_sheet') as any)}
                className="w-full bg-white text-slate-900 border border-slate-300 rounded-xl px-3 py-2 font-semibold"
              >
                <option value="per_sheet">Per Sheet</option>
                <option value="per_order">Flat / Order</option>
                <option value="per_qty">Custom Qty (₹ × Qty)</option>
              </select>
            </div>
            <div className="lg:col-span-1">
              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-blue-700 text-white font-bold py-2 px-3 rounded-xl cursor-pointer"
              >
                + Add
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

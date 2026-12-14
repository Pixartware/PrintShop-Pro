import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Download,
  CheckCircle2,
  Maximize2,
  X,
  Share2,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  Monitor,
  Command,
  Zap,
  ShieldCheck,
  HardDrive,
  Cpu,
  MessageCircle,
  ExternalLink,
  ArrowRight,
  Lock,
  Clock,
  Ban,
  ShieldAlert
} from 'lucide-react';
import { SOFTWARE_CATALOG } from '../../data/softwareCatalog';
import { SoftwareItem } from '../../types/software';
import { useSettings } from '../../context/SettingsContext';
import { useCustomerAuth } from '../../context/CustomerAuthContext';

interface SoftwareDetailViewProps {
  item: SoftwareItem;
  onBack: () => void;
  onSelectSoftware: (item: SoftwareItem) => void;
  onRequireAuth?: () => void;
}

export const SoftwareDetailView: React.FC<SoftwareDetailViewProps> = ({
  item,
  onBack,
  onSelectSoftware,
  onRequireAuth
}) => {
  const { settings, updateSettingsCache } = useSettings();
  const { isApproved, isPending, isLoggedIn } = useCustomerAuth();
  const [activeShotIdx, setActiveShotIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloadStarted, setDownloadStarted] = useState(false);

  useEffect(() => {
    fetch(`/api/software/controls?t=${Date.now()}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (json?.success && json.data) {
          updateSettingsCache({ software_controls: json.data });
        }
      })
      .catch(() => {});
  }, [item.id]);

  const softwareControls = settings.software_controls || {};
  const itemControl = softwareControls[item.id] || softwareControls[item.slug] || {};
  const isItemHidden = Boolean(itemControl.hidden);
  const isDownloadBlocked = Boolean(itemControl.downloadBlocked);

  const cleanPhone = String(settings.whatsapp_number || '919016671446').replace(/[^0-9]/g, '');
  const shots = item.screenshots.length > 0 ? item.screenshots : [{ url: item.iconUrl, caption: item.name }];
  const activeShot = shots[activeShotIdx] || shots[0];

  const rawCrossPlatform = item.crossPlatformSlug
    ? SOFTWARE_CATALOG.find((s) => s.slug === item.crossPlatformSlug)
    : undefined;
  const crossPlatformItem = rawCrossPlatform &&
    !(softwareControls[rawCrossPlatform.id]?.hidden || softwareControls[rawCrossPlatform.slug]?.hidden)
    ? rawCrossPlatform
    : undefined;

  const relatedItems = SOFTWARE_CATALOG.filter((s) => {
    const c = softwareControls[s.id] || softwareControls[s.slug];
    return !c?.hidden && s.category === item.category && s.id !== item.id;
  }).slice(0, 4);

  if (isItemHidden) {
    return (
      <div className="w-full max-w-3xl mx-auto px-4 py-16">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 text-center space-y-5 shadow-lg">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 flex items-center justify-center">
            <ShieldAlert className="w-8 h-8 text-rose-600 dark:text-rose-400" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Software Unavailable
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            આ સોફ્ટવેર હાલમાં એડમિન દ્વારા હટાવવામાં અથવા બંધ કરવામાં આવ્યું છે. અન્ય ઉપલબ્ધ ટૂલ્સ જોવા માટે નીચે બટન પર ક્લિક કરો.
          </p>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold px-6 py-3 rounded-2xl shadow-md cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Software &amp; Tools</span>
          </button>
        </div>
      </div>
    );
  }

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/software/${encodeURIComponent(item.slug)}`
      : `https://printshop-pro.vercel.app/software/${encodeURIComponent(item.slug)}`;

  const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `💻 *${item.name} (${item.platform})*\n${item.tagline}\n\n📦 Size: ${item.fileSizeText} (${item.fileFormat})\n👉 *Screenshots, Details & Free Download:*\n${shareUrl}\n\n✨ Akshar PrintShop Pro Software Hub`
  )}`;

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  const handleDownload = () => {
    setDownloadStarted(true);
    setTimeout(() => setDownloadStarted(false), 4000);
  };

  const getPlatformIcon = () => {
    if (item.category === 'Mac Apps') return <Command className="w-4 h-4 text-blue-600 dark:text-blue-400" />;
    if (item.category === 'Windows Apps') return <Monitor className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />;
    return <Zap className="w-4 h-4 text-orange-500" />;
  };

  return (
    <div className="w-full max-w-[1880px] 2xl:max-w-[2200px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-8 space-y-10">
      {/* Top Action & Breadcrumb Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 px-4 py-2 rounded-full transition-colors cursor-pointer shadow-xs"
          >
            <ArrowLeft className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Back to Software &amp; Tools</span>
          </button>

          <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>{item.category}</span>
            <span>/</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">{item.name}</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyShareLink}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 px-3.5 py-2 rounded-full transition-all cursor-pointer shadow-xs"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-blue-600" />}
            <span>{copiedLink ? 'Link Copied!' : 'Copy Page Link'}</span>
          </button>

          <a
            href={whatsappShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 border border-emerald-300 dark:border-emerald-800 px-3.5 py-2 rounded-full transition-all shadow-xs"
          >
            <Share2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Share on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Main 2-Column Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-start">
        {/* LEFT COLUMN: Screenshots, Overview, Features, Installation */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-8 min-w-0 w-full">
          {/* Interactive Screenshot Gallery */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-5 border border-slate-200/90 dark:border-slate-800 shadow-lg space-y-4">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-950 border border-slate-200/40 dark:border-slate-800 flex items-center justify-center group">
              <img
                src={activeShot.url}
                alt={activeShot.caption}
                onClick={() => setZoomOpen(true)}
                className="w-full h-full object-contain cursor-zoom-in select-none"
              />

              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                className="absolute top-3 right-3 bg-slate-900/85 hover:bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-white/15 backdrop-blur-md cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Full Screen</span>
              </button>

              {shots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveShotIdx((activeShotIdx - 1 + shots.length) % shots.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white flex items-center justify-center border border-white/20 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveShotIdx((activeShotIdx + 1) % shots.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white flex items-center justify-center border border-white/20 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {activeShot.caption}
              </p>
              {shots.length > 1 && (
                <div className="flex items-center gap-2">
                  {shots.map((s, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveShotIdx(idx)}
                      className={`w-16 h-10 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        idx === activeShotIdx
                          ? 'border-blue-600 ring-2 ring-blue-500/30'
                          : 'border-slate-200 dark:border-slate-700 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={s.url} alt={s.caption} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* About This Software */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-4">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              About {item.name}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {item.longDescription}
            </p>
          </div>

          {/* Key Features */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-5">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Key Capabilities &amp; Features
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {item.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 leading-snug">
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Installation & Setup Guide */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-5">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              How to Download &amp; Install
            </h2>
            <div className="space-y-3">
              {item.howToInstall.map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800"
                >
                  <div className="w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-0.5">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Sticky Download & Specifications Card */}
        <div className="lg:col-span-5 xl:col-span-4 space-y-5 lg:sticky lg:top-24 min-w-0 w-full">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-xl space-y-6">
            {/* Brand Header */}
            <div className="flex items-start gap-4">
              {item.category !== 'Mac Quick Actions' ? (
                <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2 shrink-0 flex items-center justify-center shadow-sm">
                  <img src={item.iconUrl} alt={item.name} className="w-full h-full object-contain rounded-xl" />
                </div>
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-orange-50 dark:bg-orange-950/60 border border-orange-200 dark:border-orange-800 shrink-0 flex items-center justify-center shadow-sm">
                  <Zap className="w-8 h-8 text-orange-500" />
                </div>
              )}

              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 mb-1.5">
                  {getPlatformIcon()}
                  <span>{item.category}</span>
                </div>
                <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                  {item.name}
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {item.tagline}
                </p>
              </div>
            </div>

            {/* File Metadata Strip */}
            <div className="grid grid-cols-3 gap-2.5 text-center bg-slate-50 dark:bg-slate-950 p-3.5 rounded-2xl border border-slate-200/80 dark:border-slate-800">
              <div>
                <div className="text-[10px] uppercase font-bold text-slate-400">Version</div>
                <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">
                  v{item.version}
                </div>
              </div>
              <div className="border-x border-slate-200 dark:border-slate-800">
                <div className="text-[10px] uppercase font-bold text-slate-400">Format</div>
                <div className="text-xs sm:text-sm font-extrabold text-blue-600 dark:text-blue-400 mt-0.5">
                  {item.fileFormat}
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-slate-400">File Size</div>
                <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {item.fileSizeText}
                </div>
              </div>
            </div>

            {/* Primary Download Button (Checks Admin Block Status & User Approval) */}
            <div className="space-y-3">
              {isDownloadBlocked ? (
                <div className="space-y-3">
                  <button
                    type="button"
                    disabled
                    className="w-full py-4 px-5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 font-extrabold text-sm shadow-xs flex items-center justify-center gap-2.5 cursor-not-allowed"
                  >
                    <Ban className="w-5 h-5" />
                    <span>Download Temporarily Blocked</span>
                  </button>
                  <div className="p-3.5 rounded-2xl bg-rose-50/70 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs text-rose-800 dark:text-rose-200 leading-relaxed">
                    {itemControl.blockReason ||
                      `આ સોફ્ટવેર (${item.name}) નું ડાઉનલોડ હાલમાં એડમિન દ્વારા બ્લોક કરવામાં આવ્યું છે. વધુ માહિતી માટે WhatsApp પર સંપર્ક કરો.`}
                  </div>
                </div>
              ) : isApproved ? (
                <>
                  <a
                    href={item.downloadUrl}
                    download={item.fileName}
                    onClick={handleDownload}
                    className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2.5 transition-all"
                  >
                    <Download className="w-5 h-5" />
                    <span>Download {item.fileFormat} ({item.fileSizeText})</span>
                  </a>

                  <div className="text-[11px] font-mono text-center text-slate-500 dark:text-slate-400 break-all px-2">
                    Package: {item.fileName}
                  </div>

                  {downloadStarted && (
                    <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-xs font-semibold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Your download has started! Follow the installation steps on this page once finished.</span>
                    </div>
                  )}
                </>
              ) : (
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => onRequireAuth && onRequireAuth()}
                    className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 hover:from-blue-600 hover:to-indigo-600 text-white font-extrabold text-sm shadow-lg flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                  >
                    {isPending ? <Clock className="w-5 h-5 text-amber-400" /> : <Lock className="w-5 h-5 text-blue-400" />}
                    <span>
                      {isPending
                        ? 'Approval Pending (Check Status)'
                        : 'Register / Login to Download'}
                    </span>
                  </button>
                  <div className="p-3.5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {isPending ? (
                      <span>
                        તમારું એકાઉન્ટ એડમિન રિવ્યૂમાં છે. એડમિન અપ્રૂવલ મળ્યા પછી જ <strong>{item.name}</strong> ({item.fileSizeText}) ડાઉનલોડ કરી શકાશે.
                      </span>
                    ) : (
                      <span>
                        આ સોફ્ટવેર (<strong>{item.fileSizeText}</strong>) ડાઉનલોડ કરવા માટે નવું રજીસ્ટ્રેશન કરવું અને એડમિન અપ્રૂવલ મેળવવું જરૂરી છે. {isLoggedIn ? '' : 'ઉપરના બટન પર ક્લિક કરીને રજીસ્ટર અથવા લોગિન કરો.'}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Cross-platform switcher button */}
              {crossPlatformItem && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectSoftware(crossPlatformItem);
                    setActiveShotIdx(0);
                  }}
                  className="w-full py-3 px-4 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    {crossPlatformItem.category === 'Windows Apps' ? (
                      <Monitor className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    ) : (
                      <Command className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    )}
                    <span>Also available for {item.crossPlatformLabel}</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </button>
              )}
            </div>

            {/* Technical Specs */}
            <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-3 text-xs">
              <h3 className="font-bold uppercase tracking-wider text-slate-400 text-[11px]">
                Technical Details
              </h3>
              <div className="space-y-2.5">
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5" /> Architecture
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white text-right">
                    {item.architecture}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <HardDrive className="w-3.5 h-3.5" /> Compatibility
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white text-right">
                    {item.minOs}
                  </span>
                </div>
                {item.bundleId && (
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-500 dark:text-slate-400">Bundle ID</span>
                    <span className="font-mono text-[11px] text-slate-700 dark:text-slate-300 text-right">
                      {item.bundleId}
                    </span>
                  </div>
                )}
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" /> Publisher
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white text-right">
                    {item.developer}
                  </span>
                </div>
              </div>
            </div>

            {/* Requirements */}
            <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-2.5">
              <h3 className="font-bold uppercase tracking-wider text-slate-400 text-[11px]">
                System Requirements
              </h3>
              <ul className="space-y-1.5">
                {item.requirements.map((req, idx) => (
                  <li key={idx} className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support CTA */}
            <a
              href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                `Hello Akshar PrintShop Pro, I need assistance with ${item.name} (${item.platform}).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 hover:bg-emerald-100/70 transition-colors"
            >
              <div className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    Need Installation Help?
                  </div>
                  <div className="text-[11px] text-emerald-700 dark:text-emerald-300">
                    WhatsApp Support: +{cleanPhone}
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </a>
          </div>
        </div>
      </div>

      {/* Related Software in Same Category */}
      {relatedItems.length > 0 && (
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-5">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            More in {item.category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedItems.map((rel) => (
              <div
                key={rel.id}
                onClick={() => {
                  onSelectSoftware(rel);
                  setActiveShotIdx(0);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:border-blue-500 transition-all cursor-pointer group shadow-xs"
              >
                <div className="aspect-[16/10] bg-slate-950 overflow-hidden">
                  <img
                    src={rel.screenshots[0]?.url || rel.iconUrl}
                    alt={rel.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white truncate">
                      {rel.name}
                    </h3>
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 shrink-0">
                      {rel.fileSizeText}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {rel.shortDescription}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Fullscreen Screenshot Lightbox */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={activeShot.url}
            alt={activeShot.caption}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
};

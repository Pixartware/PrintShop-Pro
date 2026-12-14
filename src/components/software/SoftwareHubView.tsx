import React, { useMemo, useState } from 'react';
import {
  Download,
  Search,
  Monitor,
  Command,
  Zap,
  ArrowRight,
  Layers,
  Cpu,
  CheckCircle2,
  FolderCog,
  Sparkles,
  X,
  Lock,
  Clock,
  Ban
} from 'lucide-react';
import { SOFTWARE_CATALOG, SOFTWARE_CATEGORIES } from '../../data/softwareCatalog';
import { SoftwareCategory, SoftwareItem } from '../../types/software';
import { useCustomerAuth } from '../../context/CustomerAuthContext';
import { useSettings } from '../../context/SettingsContext';

interface SoftwareHubViewProps {
  onSelectSoftware: (item: SoftwareItem) => void;
  onRequireAuth?: () => void;
}

export const SoftwareHubView: React.FC<SoftwareHubViewProps> = ({ onSelectSoftware, onRequireAuth }) => {
  const { isApproved, isPending } = useCustomerAuth();
  const { settings, updateSettingsCache } = useSettings();
  const softwareControls = settings.software_controls || {};
  const [selectedCategory, setSelectedCategory] = useState<'all' | SoftwareCategory>('all');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  React.useEffect(() => {
    fetch(`/api/software/controls?t=${Date.now()}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (json?.success && json.data) {
          updateSettingsCache({ software_controls: json.data });
        }
      })
      .catch(() => {});
  }, []);

  const visibleCatalog = useMemo(() => {
    return SOFTWARE_CATALOG.filter((item) => {
      const ctrl = softwareControls[item.id] || softwareControls[item.slug];
      return !ctrl?.hidden;
    });
  }, [softwareControls]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: visibleCatalog.length,
      'Mac Apps': 0,
      'Windows Apps': 0,
      'Mac Quick Actions': 0
    };
    visibleCatalog.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, [visibleCatalog]);

  const subCategories = useMemo(() => {
    const pool =
      selectedCategory === 'all'
        ? visibleCatalog
        : visibleCatalog.filter((item) => item.category === selectedCategory);
    const set = new Set<string>();
    pool.forEach((item) => set.add(item.subCategory));
    return ['all', ...Array.from(set)];
  }, [selectedCategory, visibleCatalog]);

  const filteredItems = useMemo(() => {
    return visibleCatalog.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (selectedSubCategory !== 'all' && item.subCategory !== selectedSubCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.tagline.toLowerCase().includes(q) ||
          item.shortDescription.toLowerCase().includes(q) ||
          item.subCategory.toLowerCase().includes(q) ||
          item.fileName.toLowerCase().includes(q) ||
          item.features.some((f) => f.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [selectedCategory, selectedSubCategory, searchQuery, visibleCatalog]);

  const groupedSections = useMemo(() => {
    const order: SoftwareCategory[] = ['Mac Apps', 'Windows Apps', 'Mac Quick Actions'];
    return order
      .map((cat) => ({
        category: cat,
        meta: SOFTWARE_CATEGORIES.find((c) => c.id === cat),
        items: filteredItems.filter((item) => item.category === cat)
      }))
      .filter((sec) => sec.items.length > 0);
  }, [filteredItems]);

  const handleDownloadClick = (e: React.MouseEvent, item: SoftwareItem) => {
    e.stopPropagation();
    setDownloadingId(item.id);
    setTimeout(() => setDownloadingId((prev) => (prev === item.id ? null : prev)), 2500);
  };

  const getCategoryIcon = (cat: string) => {
    if (cat === 'Mac Apps') return <Command className="w-4 h-4 text-blue-600 dark:text-blue-400" />;
    if (cat === 'Windows Apps') return <Monitor className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />;
    if (cat === 'Mac Quick Actions') return <Zap className="w-4 h-4 text-orange-500" />;
    return <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400" />;
  };

  const getPlatformBadgeClass = (cat: SoftwareCategory) => {
    if (cat === 'Mac Apps') {
      return 'bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800';
    }
    if (cat === 'Windows Apps') {
      return 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800';
    }
    return 'bg-orange-50 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800';
  };

  const renderCard = (item: SoftwareItem) => {
    const primaryShot = item.screenshots[0]?.url || item.iconUrl;
    const isQuickAction = item.category === 'Mac Quick Actions';
    const isDownloading = downloadingId === item.id;
    const ctrl = softwareControls[item.id] || softwareControls[item.slug] || {};
    const isDownloadBlocked = Boolean(ctrl.downloadBlocked);

    return (
      <div
        key={item.id}
        onClick={() => onSelectSoftware(item)}
        className="group bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-xs hover:shadow-xl hover:border-blue-400/70 dark:hover:border-blue-600/70 transition-all duration-200 overflow-hidden flex flex-col cursor-pointer"
      >
        {/* Screenshot Preview */}
        <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden border-b border-slate-200/70 dark:border-slate-800">
          <img
            src={primaryShot}
            alt={item.name}
            loading="lazy"
            className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
          />

          {/* Top Left Platform Pill */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <span
              className={`text-[11px] font-bold px-2.5 py-1 rounded-full border backdrop-blur-md shadow-xs flex items-center gap-1 ${getPlatformBadgeClass(
                item.category
              )}`}
            >
              {getCategoryIcon(item.category)}
              <span>{item.platform}</span>
            </span>
          </div>

          {/* Top Right Size / Format Badge */}
          <div className="absolute top-3 right-3 bg-slate-900/85 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/15">
            {item.fileFormat} • {item.fileSizeText}
          </div>
        </div>

        {/* Body */}
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex items-start gap-3.5">
            {!isQuickAction ? (
              <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-1.5 shrink-0 flex items-center justify-center shadow-xs">
                <img src={item.iconUrl} alt={item.name} className="w-full h-full object-contain rounded-xl" />
              </div>
            ) : (
              <div className="w-11 h-11 rounded-2xl bg-orange-50 dark:bg-orange-950/60 border border-orange-200 dark:border-orange-800 shrink-0 flex items-center justify-center">
                <Zap className="w-5 h-5 text-orange-500" />
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {item.name}
                </h3>
                <span className="text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400 shrink-0">
                  v{item.version}
                </span>
              </div>
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 truncate mt-0.5">
                {item.subCategory}
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-3.5 line-clamp-2 leading-relaxed flex-1">
            {item.shortDescription}
          </p>

          {/* Actions Row */}
          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/90 flex items-center gap-2.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectSoftware(item);
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer"
            >
              <span>Details & Preview</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {isDownloadBlocked ? (
              <button
                type="button"
                disabled
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 px-3.5 py-2.5 rounded-xl shrink-0 cursor-not-allowed opacity-90"
                title={ctrl.blockReason || 'Download temporarily blocked by Administrator'}
              >
                <Ban className="w-3.5 h-3.5" />
                <span>Blocked</span>
              </button>
            ) : isApproved ? (
              <a
                href={item.downloadUrl}
                download={item.fileName}
                onClick={(e) => handleDownloadClick(e, item)}
                className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-700 px-4 py-2.5 rounded-xl shadow-md shadow-blue-600/20 transition-all shrink-0"
              >
                {isDownloading ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Starting...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </>
                )}
              </a>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onRequireAuth) onRequireAuth();
                }}
                className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-slate-800 hover:bg-blue-600 dark:bg-slate-700 dark:hover:bg-blue-600 px-3.5 py-2.5 rounded-xl shadow-xs transition-all shrink-0 cursor-pointer"
                title={isPending ? 'Admin Approval Pending' : 'Register / Login required to download'}
              >
                {isPending ? <Clock className="w-3.5 h-3.5 text-amber-400" /> : <Lock className="w-3.5 h-3.5 text-blue-300" />}
                <span>{isPending ? 'Pending' : 'Login'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      {/* Top Header Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/80 via-slate-50 to-slate-50 dark:from-[#0B1528] dark:via-[#0B0F19] dark:to-[#0B0F19] py-8 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="w-full max-w-[1880px] 2xl:max-w-[2200px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300 bg-blue-100/80 dark:bg-blue-950/70 px-3.5 py-1.5 rounded-full border border-blue-200 dark:border-blue-800">
                <Cpu className="w-3.5 h-3.5 text-orange-500" />
                <span>Akshar PrintShop Pro • Software &amp; Automation Hub</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Desktop <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-orange-500 bg-clip-text text-transparent">Software &amp; Tools</span>
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Download dedicated macOS &amp; Windows apps and 40 one-click Finder Quick Actions built for print shops, billing, label cropping, QR design &amp; media automation.
              </p>
            </div>

            {/* Search Box */}
            <div className="w-full lg:w-96 shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search apps, PDF tools, Quick Actions..."
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-2xl pl-11 pr-10 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-xs"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white p-1 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Primary Category Filter Tabs */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            {SOFTWARE_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id as 'all' | SoftwareCategory);
                    setSelectedSubCategory('all');
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-transparent shadow-md shadow-blue-600/20'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-blue-400'
                  }`}
                >
                  {getCategoryIcon(cat.id)}
                  <span>{cat.name}</span>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-extrabold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {categoryCounts[cat.id] || 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Subcategory Chips */}
          {subCategories.length > 2 && (
            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <span className="text-[11px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 mr-1">
                Filter Topic:
              </span>
              {subCategories.map((sub) => {
                const active = selectedSubCategory === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSelectedSubCategory(sub)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                      active
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent'
                        : 'bg-white/70 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                    }`}
                  >
                    {sub === 'all' ? 'All Topics' : sub}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Main Category-Wise Grid Sections */}
      <section className="w-full max-w-[1880px] 2xl:max-w-[2200px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-10 space-y-14">
        {groupedSections.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-3">
            <Sparkles className="w-10 h-10 text-blue-500 mx-auto" />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              No matching software or tools found
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Try clearing your search filter or switching to All Software &amp; Tools.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedSubCategory('all');
                setSearchQuery('');
              }}
              className="mt-2 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          groupedSections.map((section) => (
            <div key={section.category} className="space-y-6">
              {/* Category Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-slate-800 border border-blue-200/80 dark:border-slate-700 flex items-center justify-center">
                    {getCategoryIcon(section.category)}
                  </div>
                  <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
                      <span>{section.category}</span>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                        {section.items.length} {section.items.length === 1 ? 'Item' : 'Items'}
                      </span>
                    </h2>
                    {section.meta && (
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                        {section.meta.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {section.items.map(renderCard)}
              </div>
            </div>
          ))
        )}

        {/* Upcoming Automation Folders Notice */}
        <div className="bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center shrink-0">
              <FolderCog className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                More Categories Coming Soon: Mac Automation &amp; Mac Folder Actions
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Dedicated folder-watch scripts and advanced macOS automation bundles will appear here automatically as they are published.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

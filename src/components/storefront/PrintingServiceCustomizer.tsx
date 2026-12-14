import React, { useState, useEffect, useRef } from 'react';
import { Product, UploadedPhotoInfo, PrintingConfig, PrintingMediaOption } from '../../types';
import { useCart } from '../../context/CartContext';
import { useCustomerAuth } from '../../context/CustomerAuthContext';
import { useSettings } from '../../context/SettingsContext';
import { 
  Printer, 
  Layers, 
  Scissors, 
  Sparkles, 
  UploadCloud, 
  Check, 
  Plus, 
  Minus, 
  Trash2, 
  FileText, 
  AlertCircle, 
  ShoppingBag, 
  ArrowRight, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  ShieldCheck, 
  Maximize2,
  X,
  Lock,
  Clock
} from 'lucide-react';

export interface PrintingServiceCustomizerProps {
  product?: Product;
  onAddedToCart?: () => void;
  onShare?: (product: Product) => void;
  onInstantCheckout?: () => void;
  onRequireAuth?: () => void;
}

// Complete pricing matrix provided by Akshar PrintShop Pro
export const DEFAULT_PRINTING_PRICING: PrintingMediaOption[] = [
  {
    media: "350 Gsm",
    tagline: "Ultra heavyweight rigid cardstock",
    desc: "Premium luxury cardstock for high-end business cards, invitation cards, luxury wedding stationery, and packaging.",
    sizes: [
      { name: "12x18 (Single)", lamination: 4.5, cutting: null, baseCost: 14 },
      { name: "12x18 (Both side)", lamination: 6, cutting: null, baseCost: 17 },
      { name: "13x19 (Single)", lamination: 4.75, cutting: null, baseCost: 15 },
      { name: "13x19 (Both side)", lamination: 6.5, cutting: null, baseCost: 18 },
    ]
  },
  {
    media: "300 Gsm",
    tagline: "Heavyweight premium cardstock (Most Popular)",
    desc: "Sturdy cardstock with exceptional ink holdout. Ideal for certificate prints, greeting cards, product tags, and menus.",
    sizes: [
      { name: "12x18 (Single)", lamination: 4.5, cutting: null, baseCost: 13 },
      { name: "12x18 (Both side)", lamination: 6, cutting: null, baseCost: 16 },
      { name: "13x19 (Single)", lamination: 4.75, cutting: null, baseCost: 14 },
      { name: "13x19 (Both side)", lamination: 6.5, cutting: null, baseCost: 17 },
    ]
  },
  {
    media: "250 Gsm",
    tagline: "Medium-heavy flexible cardstock",
    desc: "Versatile medium cardstock perfect for photobook covers, corporate folders, flyers, and table tent cards.",
    sizes: [
      { name: "12x18 (Single)", lamination: 4.5, cutting: null, baseCost: 12 },
      { name: "12x18 (Both side)", lamination: 6, cutting: null, baseCost: 15 },
      { name: "13x19 (Single)", lamination: 4.75, cutting: null, baseCost: 13 },
      { name: "13x19 (Both side)", lamination: 6.5, cutting: null, baseCost: 16 },
    ]
  },
  {
    media: "210 Gsm",
    tagline: "Standard cardstock for promotional print",
    desc: "Economical sturdy paper for promotional handouts, brochures, book divider pages, and event programs.",
    sizes: [
      { name: "12x18 (Single)", lamination: 4.5, cutting: null, baseCost: 11.5 },
      { name: "12x18 (Both side)", lamination: 6, cutting: null, baseCost: 14 },
      { name: "13x19 (Single)", lamination: 4.75, cutting: null, baseCost: 12 },
      { name: "13x19 (Both side)", lamination: 6.5, cutting: null, baseCost: 15 },
    ]
  },
  {
    media: "170 Gsm",
    tagline: "Smooth coated art paper",
    desc: "High-resolution smooth art paper for art catalog inners, photo posters, and premium marketing brochures.",
    sizes: [
      { name: "12x18 (Single)", lamination: 4.5, cutting: null, baseCost: 11 },
      { name: "12x18 (Both side)", lamination: 6, cutting: null, baseCost: 14 },
      { name: "13x19 (Single)", lamination: 4.75, cutting: null, baseCost: 12 },
      { name: "13x19 (Both side)", lamination: 6.5, cutting: null, baseCost: 15 },
    ]
  },
  {
    media: "100 /130 Gsm",
    tagline: "Lightweight commercial bond & flyers",
    desc: "Crisp white stationery paper for bulk corporate invoices, letterheads, instruction pamphlets, and manuals.",
    sizes: [
      { name: "12x18 (Single)", lamination: 4.5, cutting: null, baseCost: 10 },
      { name: "12x18 (Both side)", lamination: 6, cutting: null, baseCost: 13 },
      { name: "13x19 (Single)", lamination: 4.75, cutting: null, baseCost: 11 },
      { name: "13x19 (Both side)", lamination: 6.5, cutting: null, baseCost: 14 },
    ]
  },
  {
    media: "Sticker Sheet",
    tagline: "Self-adhesive paper & vinyl with Lamination & Half Cut",
    desc: "High-tack self-adhesive label stock with optional Thermal Lamination and CNC kiss-cut / half-cut for round, square, or custom shapes.",
    sizes: [
      { name: "12x18 (Single)", lamination: 4.5, cutting: 8, baseCost: 13 },
      { name: "13x19 (Single)", lamination: 4.75, cutting: 8, baseCost: 16 },
    ]
  },
  {
    media: "OPEQUE / TRANSPRENT",
    tagline: "Specialty synthetic non-tear film with optional Half Cut",
    desc: "Waterproof synthetic polymer film in Opaque White or Crystal Clear with optional Half Cut. Perfect for boutique jars, beverage labels, and overlays.",
    sizes: [
      { name: "12x18 (Single)", lamination: null, cutting: 8, baseCost: 17 },
      { name: "13x19 (Single)", lamination: null, cutting: 8, baseCost: 20 },
    ]
  },
  {
    media: "A3 Letter Head",
    tagline: "Executive bond paper",
    desc: "Premium bond sheet specially calibrated for corporate stationery, official contracts, certificates, and header documents.",
    sizes: [
      { name: "A3 (Single)", lamination: null, cutting: null, baseCost: 9.5 },
    ]
  },
  {
    media: "PARTY PAPER PRINTING",
    tagline: "Customer Paper Supply • Optional Thermal Lamination",
    desc: "Customer-supplied party paper printing with optional Thermal Lamination. Optimized for birthday decorations, welcome signage, and photo banners.",
    sizes: [
      { name: "13*19 (Single)", lamination: 4.75, cutting: null, baseCost: 9 },
    ]
  }
];

export const DEFAULT_PRINTING_CONFIG: PrintingConfig = {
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
  mediaList: DEFAULT_PRINTING_PRICING.map(m => ({ ...m, active: true }))
};

export const PRINT_SERVICE_SLIDES = [
  {
    url: "/catalog-images/00 Personalized Print Service/01 Custom Printing Showcase_ Flyers, Cards & Stickers-5.jpg",
    title: "Flyers, Cards & Custom Stickers",
    subtitle: "Commercial & Custom Bulk Print Hub"
  },
  {
    url: "/catalog-images/00 Personalized Print Service/01 Personalised Print Services Infographic Grid.jpg",
    title: "Personalized Print Service",
    subtitle: "Complete Media, Lamination & Cutting Grid"
  },
  {
    url: "/catalog-images/00 Personalized Print Service/01 Personalized Print Service Showcase-1.jpg",
    title: "Vibrant Archival Color Printing",
    subtitle: "100 GSM to 350 GSM Studio Cardstocks"
  },
  {
    url: "/catalog-images/00 Personalized Print Service/01 Personalized Prints, Stickers & Packaging.jpg",
    title: "Bespoke Packaging & Stickers",
    subtitle: "Waterproof Vinyl & Paper Stickers"
  },
  {
    url: "/catalog-images/00 Personalized Print Service/02 Print Sheet Size Comparison-3.jpg",
    title: "Print Sheet Size Comparison",
    subtitle: "12×18, 13×19 & A3 Formats (Single / Both Side)"
  },
  {
    url: "/catalog-images/00 Personalized Print Service/03 Premium Media & Sticker Guide.jpg",
    title: "Premium Media & Substrates",
    subtitle: "Opaque, Transparent, Cardstock & Sticker Sheets"
  },
  {
    url: "/catalog-images/00 Personalized Print Service/04 Premium Lamination Finish Options.jpg",
    title: "Thermal Gloss & Matte Lamination",
    subtitle: "Waterproof, Anti-Scratch Protective Shield"
  },
  {
    url: "/catalog-images/00 Personalized Print Service/05 Custom Floral Packaging Solutions.jpg",
    title: "Precision Packaging & Cards",
    subtitle: "Folded Creasing, Boxes & Luxury Branding"
  },
  {
    url: "/catalog-images/00 Personalized Print Service/06 Precision Cutting Services Infographic.jpg",
    title: "Half Cut (Kiss Cut) & Full Die-Cut",
    subtitle: "Precision Machine Contour Cutting & Creasing"
  },
  {
    url: "/catalog-images/00 Personalized Print Service/Custom Paper Prints Showcase (1).jpg",
    title: "Commercial Digital Printing",
    subtitle: "Dynamic Live Pricing: Unit Cost × Qty"
  }
];

export interface UploadedDesignFile {
  name: string;
  size: number;
  type: string;
  extension: string;
  previewUrl?: string;
}

export const PrintingServiceCustomizer: React.FC<PrintingServiceCustomizerProps> = ({
  product,
  onAddedToCart,
  onShare,
  onInstantCheckout,
  onRequireAuth
}) => {
  const { addToCart } = useCart();
  const { isApproved, isPending, isLoggedIn } = useCustomerAuth();
  const { settings } = useSettings();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const printingConfig: PrintingConfig = settings.printing_config || DEFAULT_PRINTING_CONFIG;
  const activeMediaList = React.useMemo(() => {
    const list = (printingConfig.mediaList || DEFAULT_PRINTING_PRICING).filter(
      m => m.active !== false && Array.isArray(m.sizes) && m.sizes.length > 0
    );
    return list.length > 0 ? list : DEFAULT_PRINTING_PRICING.map(m => ({ ...m, active: true }));
  }, [printingConfig]);

  const activeExtraServices = React.useMemo(() => {
    return (printingConfig.extraServices || []).filter(s => s && s.active !== false);
  }, [printingConfig]);

  // Slideshow State
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isAutoSlidePaused, setIsAutoSlidePaused] = useState(false);
  const [zoomModalOpen, setZoomModalOpen] = useState(false);

  // Customizer Configuration State
  const [selectedMediaName, setSelectedMediaName] = useState<string>("300 Gsm");
  const [selectedSizeName, setSelectedSizeName] = useState<string>("12x18 (Single)");
  const [hasLamination, setHasLamination] = useState<boolean>(false);
  const [laminationType, setLaminationType] = useState<'Gloss' | 'Matte'>('Gloss');
  const [hasHalfCut, setHasHalfCut] = useState<boolean>(false);
  const [hasFullCutCreasing, setHasFullCutCreasing] = useState<boolean>(false);
  const [selectedExtraIds, setSelectedExtraIds] = useState<string[]>([]);
  const [extraServiceQtys, setExtraServiceQtys] = useState<Record<string, number>>({});
  const [quantity, setQuantity] = useState<number>(10);
  const [notes, setNotes] = useState<string>('');
  
  // Design Files State
  const [uploadedFiles, setUploadedFiles] = useState<UploadedDesignFile[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState(false);

  // Keep selected media & size valid if admin updates the catalog
  useEffect(() => {
    const mediaMatch = activeMediaList.find(m => m.media === selectedMediaName);
    if (!mediaMatch) {
      const fallback = activeMediaList[0];
      setSelectedMediaName(fallback.media);
      setSelectedSizeName(fallback.sizes[0]?.name || '');
      return;
    }
    const sizeMatch = mediaMatch.sizes.find(s => s.name === selectedSizeName);
    if (!sizeMatch && mediaMatch.sizes.length > 0) {
      setSelectedSizeName(mediaMatch.sizes[0].name);
      if (mediaMatch.sizes[0].lamination === null) setHasLamination(false);
      if (mediaMatch.sizes[0].cutting === null) setHasHalfCut(false);
    }
  }, [activeMediaList, selectedMediaName, selectedSizeName]);

  // Auto Slideshow Effect (every 4s)
  useEffect(() => {
    if (isAutoSlidePaused || zoomModalOpen) return;
    const interval = setInterval(() => {
      setActiveImageIndex(prev => (prev + 1) % PRINT_SERVICE_SLIDES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoSlidePaused, zoomModalOpen]);

  // Derived Media & Size Definitions
  const currentMediaDef = activeMediaList.find(m => m.media === selectedMediaName) || activeMediaList[0];
  const currentSizeDef = currentMediaDef.sizes.find(s => s.name === selectedSizeName) || currentMediaDef.sizes[0];

  // When Media changes, update Size & Reset incompatible options
  const handleSelectMedia = (mediaName: string) => {
    setSelectedMediaName(mediaName);
    const media = activeMediaList.find(m => m.media === mediaName);
    if (media && media.sizes.length > 0) {
      setSelectedSizeName(media.sizes[0].name);
      if (media.sizes[0].lamination === null) setHasLamination(false);
      if (media.sizes[0].cutting === null) setHasHalfCut(false);
    }
  };

  // Price Calculation Engine: (Unit Cost × Quantity) + Flat Order Services
  const baseCost = currentSizeDef.baseCost;
  const laminationCost = (hasLamination && currentSizeDef.lamination !== null) ? currentSizeDef.lamination : 0;
  const halfCutCost = (hasHalfCut && currentSizeDef.cutting !== null) ? currentSizeDef.cutting : 0;
  const fullCutEnabled = printingConfig.fullCutCreasingActive !== false;
  const fullCutUnitRate = Number(printingConfig.fullCutCreasingPrice ?? 10);
  const fullCutCost = (hasFullCutCreasing && fullCutEnabled) ? fullCutUnitRate : 0;

  const chosenExtraServices = activeExtraServices.filter(s => selectedExtraIds.includes(s.id));
  const perSheetExtrasCost = chosenExtraServices
    .filter(s => s.pricingMode !== 'per_order' && s.pricingMode !== 'per_qty')
    .reduce((sum, s) => sum + (Number(s.price) || 0), 0);
  const perOrderExtrasCost = chosenExtraServices
    .filter(s => s.pricingMode === 'per_order')
    .reduce((sum, s) => sum + (Number(s.price) || 0), 0);
  const getSvcQty = (id: string) => Math.max(1, Number(extraServiceQtys[id] || 1));
  const perQtyExtrasCost = chosenExtraServices
    .filter(s => s.pricingMode === 'per_qty')
    .reduce((sum, s) => sum + (Number(s.price) || 0) * getSvcQty(s.id), 0);
  const fixedExtrasTotal = perOrderExtrasCost + perQtyExtrasCost;

  const unitCost = Number((baseCost + laminationCost + halfCutCost + fullCutCost + perSheetExtrasCost).toFixed(2));
  const totalAmount = Math.round(unitCost * quantity + fixedExtrasTotal);

  const toggleExtraService = (id: string) => {
    setSelectedExtraIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const setExtraServiceQty = (id: string, nextQty: number) => {
    const cleanQty = Math.max(1, Math.floor(Number(nextQty) || 1));
    setExtraServiceQtys(prev => ({ ...prev, [id]: cleanQty }));
    setSelectedExtraIds(prev => (prev.includes(id) ? prev : [...prev, id]));
  };

  // Handle File Uploads (ZIP, RAR, PDF, CDR, PSD, AI, JPG, PNG)
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const files = Array.from(e.target.files);
    const allowed = ['.zip', '.rar', '.pdf', '.cdr', '.psd', '.ai', '.jpg', '.jpeg', '.png'];
    
    const valid: UploadedDesignFile[] = [];
    let hasInvalid = false;

    files.forEach(file => {
      const ext = '.' + file.name.split('.').pop()?.toLowerCase();
      if (allowed.includes(ext)) {
        let preview: string | undefined = undefined;
        if (['.jpg', '.jpeg', '.png'].includes(ext)) {
          preview = URL.createObjectURL(file);
        }
        valid.push({
          name: file.name,
          size: file.size,
          type: file.type,
          extension: ext,
          previewUrl: preview
        });
      } else {
        hasInvalid = true;
      }
    });

    if (hasInvalid) {
      setFileError('Supported formats: ZIP, RAR, PDF, CDR, PSD, AI, JPG, PNG');
    } else {
      setFileError(null);
    }

    setUploadedFiles(prev => [...prev, ...valid]);
    e.target.value = '';
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  // Add to Cart (Requires Registered + Admin-Approved Customer)
  const handleAddToCart = () => {
    if (!isApproved) {
      if (onRequireAuth) onRequireAuth();
      return;
    }
    let sizeLabel = `${currentSizeDef.name} (${selectedMediaName})`;
    if (hasLamination) sizeLabel += ` • ${laminationType} Thermal Lamination`;
    if (hasHalfCut) sizeLabel += ` • Kiss-Cut Half Cut`;
    if (hasFullCutCreasing && fullCutEnabled) sizeLabel += ` • ${printingConfig.fullCutCreasingLabel || 'Full Cut & Creasing'}`;
    if (chosenExtraServices.length > 0) {
      sizeLabel += ` • ${chosenExtraServices.map(s => (s.pricingMode === 'per_qty' ? `${s.name} (×${getSvcQty(s.id)})` : s.name)).join(' • ')}`;
    }

    const mappedPhotos: UploadedPhotoInfo[] = uploadedFiles.map(f => ({
      url: f.previewUrl || '/catalog-images/00 Personalized Print Service/01 Personalised Print Services Infographic Grid.jpg',
      name: f.name,
      size: f.size,
      quality: 'Good quality'
    }));

    const effectiveUnitPrice = quantity > 0 ? Number((totalAmount / quantity).toFixed(2)) : unitCost;
    const formattedExtras = chosenExtraServices.map(s =>
      s.pricingMode === 'per_qty' ? `${s.name} (×${getSvcQty(s.id)})` : s.name
    );

    addToCart({
      product_id: product?.id || 'prod-sync-personalized_print_service',
      sku: product?.sku || 'PERSONALIZED_PRINT_SERVICE',
      product_name: `Personalized Printing Service - ${selectedMediaName}`,
      image: PRINT_SERVICE_SLIDES[activeImageIndex].url,
      size: sizeLabel,
      material: `${selectedMediaName} (${currentMediaDef.tagline})`,
      finish: hasLamination ? `${laminationType} Thermal Lamination` : 'Standard Matte Print (Unlaminated)',
      quantity,
      unit_price: effectiveUnitPrice,
      total: totalAmount,
      customization: {
        text: `Job: ${selectedMediaName} | ${selectedSizeName}`,
        notes: notes || undefined,
        photos: mappedPhotos,
        event_name: 'Commercial Digital Print',
        contact_info: `Media: ${selectedMediaName}, Size: ${selectedSizeName}, Lam: ${hasLamination ? laminationType : 'No'}, KissCut: ${hasHalfCut ? 'Yes' : 'No'}${formattedExtras.length ? `, Services: ${formattedExtras.join(', ')}` : ''}, Files: ${uploadedFiles.length}`
      },
      selected_extras: formattedExtras
    });

    setSuccessToast(true);
    setTimeout(() => setSuccessToast(false), 3000);
    if (onAddedToCart) onAddedToCart();
  };

  return (
    <div className="w-full max-w-full overflow-x-clip">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 xl:gap-10 items-start">
        
        {/* ========================================================
            LEFT COLUMN: INTERACTIVE SLIDESHOW & SPECIFICATION GUIDES
            Fixed: min-w-0 prevents horizontal overflow from thumbnail strip on mobile!
           ======================================================== */}
        <div className="lg:col-span-5 xl:col-span-5 lg:sticky lg:top-24 space-y-4 min-w-0 w-full">
          <div 
            className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl p-3 sm:p-4 shadow-xl shadow-slate-900/5 dark:shadow-black/40 border border-slate-200/90 dark:border-slate-800 relative group transition-colors min-w-0 max-w-full"
            onMouseEnter={() => setIsAutoSlidePaused(true)}
            onMouseLeave={() => setIsAutoSlidePaused(false)}
          >
            {/* Active Slideshow Viewer with object-contain (100% full uncropped image) */}
            <div className="w-full aspect-[4/3] md:aspect-square max-h-[320px] sm:max-h-[580px] rounded-xl sm:rounded-2xl overflow-hidden bg-slate-950/5 dark:bg-black/60 relative flex items-center justify-center border border-slate-200/60 dark:border-slate-800">
              <img
                src={PRINT_SERVICE_SLIDES[activeImageIndex].url}
                alt={PRINT_SERVICE_SLIDES[activeImageIndex].title}
                className="w-full h-full object-contain select-none transition-all duration-300 p-2 cursor-zoom-in"
                onClick={() => setZoomModalOpen(true)}
              />

              {/* Tag Header */}
              <div className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm border border-white/15">
                <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                <span>Guide {activeImageIndex + 1} of {PRINT_SERVICE_SLIDES.length}</span>
              </div>

              {/* Fullscreen Zoom Pill Button */}
              <button
                type="button"
                onClick={() => setZoomModalOpen(true)}
                className="absolute top-3 right-3 bg-slate-900/85 backdrop-blur-md hover:bg-slate-900 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm border border-white/15 transition-all"
                title="View Full Resolution"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Zoom</span>
              </button>

              {/* Navigation Arrows */}
              <button
                onClick={() => setActiveImageIndex((activeImageIndex - 1 + PRINT_SERVICE_SLIDES.length) % PRINT_SERVICE_SLIDES.length)}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-900/60 hover:bg-slate-900/95 text-white backdrop-blur-md flex items-center justify-center transition-all opacity-85 group-hover:opacity-100 shadow-md border border-white/20"
                title="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={() => setActiveImageIndex((activeImageIndex + 1) % PRINT_SERVICE_SLIDES.length)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-900/60 hover:bg-slate-900/95 text-white backdrop-blur-md flex items-center justify-center transition-all opacity-85 group-hover:opacity-100 shadow-md border border-white/20"
                title="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Non-Intrusive Caption Bar (Cleanly placed BELOW the image so NO part of the graphic is hidden!) */}
            <div className="mt-3 p-3 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between">
              <div className="min-w-0 pr-2">
                <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                  {PRINT_SERVICE_SLIDES[activeImageIndex].title}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {PRINT_SERVICE_SLIDES[activeImageIndex].subtitle}
                </p>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-950/80 px-2.5 py-1 rounded-lg shrink-0">
                HD Infographic
              </span>
            </div>

            {/* Thumbnail Strip */}
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-thin max-w-full">
              {PRINT_SERVICE_SLIDES.map((slide, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-14 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all bg-slate-100 dark:bg-slate-800 p-0.5 ${
                    activeImageIndex === idx 
                      ? 'border-blue-600 dark:border-blue-400 ring-2 ring-blue-500/25 scale-105 shadow-sm' 
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                  title={slide.title}
                >
                  <img src={slide.url} alt={slide.title} className="w-full h-full object-contain" />
                </button>
              ))}
            </div>

            {/* Quality Guarantees */}
            <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-2 text-[11px] text-slate-600 dark:text-slate-400 px-1">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>12-Color Pigment Presses</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>Precision Blade Kiss-Cut</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>Thermal Gloss / Matte Shield</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Printer className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                <span>Heavy GSM 100 up to 350</span>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            RIGHT COLUMN: COMMERCIAL CONFIGURATOR & PRICING
           ======================================================== */}
        <div className="lg:col-span-7 xl:col-span-7 space-y-5 sm:space-y-6 min-w-0 w-full">
          
          {/* STEP 1: PRINT MEDIA SELECTION */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-xs shrink-0">
                  1
                </span>
                <div className="min-w-0">
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    Select Print Media (Substrate &amp; GSM)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Choose from standard paper, heavy cardstock, sticker vinyl, or synthetic sheets.
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-800 shrink-0">
                {selectedMediaName}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5 pt-2">
              {activeMediaList.map((item) => {
                const isSelected = selectedMediaName === item.media;
                return (
                  <button
                    key={item.media}
                    onClick={() => handleSelectMedia(item.media)}
                    className={`p-3 sm:p-3.5 rounded-2xl text-left border transition-all cursor-pointer relative min-w-0 ${
                      isSelected
                        ? 'bg-blue-50/90 dark:bg-blue-950/50 border-blue-600 dark:border-blue-500 shadow-sm ring-2 ring-blue-600/25'
                        : 'bg-slate-50/70 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className={`font-bold text-xs sm:text-sm truncate ${isSelected ? 'text-blue-900 dark:text-blue-200 font-extrabold' : 'text-slate-800 dark:text-slate-200'}`}>
                        {item.media}
                      </span>
                      {isSelected && <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />}
                    </div>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1 leading-tight">
                      {item.tagline}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Media detail description */}
            <div className="p-3.5 bg-blue-50/60 dark:bg-slate-800/80 rounded-2xl border border-blue-200/60 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <span>{currentMediaDef.desc}</span>
            </div>
          </div>

          {/* STEP 2: PAPER SIZE & SIDES */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-xs shrink-0">
                  2
                </span>
                <div className="min-w-0">
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    Paper Size &amp; Print Sides
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Available sheet dimensions for {selectedMediaName}.
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 shrink-0">
                {isApproved ? `Base ₹${currentSizeDef.baseCost} / sheet` : '🔒 Registered Rates'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {currentMediaDef.sizes.map((size) => {
                const isSelected = selectedSizeName === size.name;
                const isBothSide = size.name.toLowerCase().includes('both side');
                return (
                  <button
                    key={size.name}
                    onClick={() => {
                      setSelectedSizeName(size.name);
                      if (size.lamination === null) setHasLamination(false);
                      if (size.cutting === null) setHasHalfCut(false);
                    }}
                    className={`p-4 rounded-2xl text-left border transition-all cursor-pointer flex justify-between items-center ${
                      isSelected
                        ? 'bg-blue-50/90 dark:bg-blue-950/50 border-blue-600 dark:border-blue-500 ring-2 ring-blue-600/25 shadow-sm'
                        : 'bg-slate-50/70 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`font-bold text-sm ${isSelected ? 'text-blue-950 dark:text-blue-100 font-extrabold' : 'text-slate-800 dark:text-slate-200'}`}>
                          {size.name}
                        </span>
                        {isBothSide && (
                          <span className="text-[10px] bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-2 py-0.5 rounded-full font-bold shadow-xs">
                            Double Side
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {isApproved ? (
                          <>
                            {size.lamination !== null ? `Thermal Lam: +₹${size.lamination}` : 'Lamination: N/A'}
                            {size.cutting !== null ? ` • Half Cut: +₹${size.cutting}` : ''}
                          </>
                        ) : (
                          <>
                            {size.lamination !== null ? 'Thermal Lam Supported' : 'Lamination: N/A'}
                            {size.cutting !== null ? ' • Half Cut Supported' : ''}
                          </>
                        )}
                      </p>
                    </div>

                    <div className="text-right">
                      {isApproved ? (
                        <>
                          <span className="font-extrabold text-base text-blue-600 dark:text-blue-400">
                            ₹{size.baseCost}
                          </span>
                          <span className="text-[10px] text-slate-400 block font-medium">per sheet</span>
                        </>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-1 rounded-full border border-blue-200 dark:border-blue-800">
                          <Lock className="w-3 h-3" />
                          <span>Login</span>
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 3: POST-PRESS ADDONS & FINISHING */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                3
              </span>
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  Finishing & Post-Press Addons
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Thermal lamination protective film, machine kiss-cutting, or creasing folds.
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              
              {/* Option A: Thermal Lamination */}
              <div className={`p-4 rounded-2xl border transition-all ${
                hasLamination 
                  ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-500 dark:border-blue-600' 
                  : 'bg-slate-50/70 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800'
              }`}>
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={hasLamination}
                      disabled={currentSizeDef.lamination === null}
                      onChange={(e) => setHasLamination(e.target.checked)}
                      className="w-5 h-5 rounded text-blue-600 border-slate-300 focus:ring-blue-500 cursor-pointer disabled:opacity-40"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm text-slate-900 dark:text-white">
                          Thermal Lamination Film
                        </span>
                        {currentSizeDef.lamination !== null ? (
                          <span className="text-[11px] bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-300 px-2.5 py-0.5 rounded-full font-bold">
                            {isApproved ? `+₹${currentSizeDef.lamination} / sheet` : 'Member Rate'}
                          </span>
                        ) : (
                          <span className="text-[10px] text-slate-400 italic">Not applicable for this size/media</span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Scratch-resistant, waterproof protective barrier that intensifies color saturation.
                      </p>
                    </div>
                  </label>
                </div>

                {/* Sub-selector for Gloss vs Matte */}
                {hasLamination && currentSizeDef.lamination !== null && (
                  <div className="mt-3 pt-3 border-t border-blue-200/80 dark:border-blue-900/60 flex flex-wrap items-center gap-2.5 sm:gap-4">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Lamination Finish:</span>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setLaminationType('Gloss')}
                        className={`px-3.5 py-1.5 text-xs font-bold rounded-xl border transition-all ${
                          laminationType === 'Gloss'
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-transparent shadow-xs'
                            : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        ✨ Gloss (High Shine)
                      </button>
                      <button
                        type="button"
                        onClick={() => setLaminationType('Matte')}
                        className={`px-3.5 py-1.5 text-xs font-bold rounded-xl border transition-all ${
                          laminationType === 'Matte'
                            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-transparent shadow-xs'
                            : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        💎 Matte (Velvety Anti-Glare)
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Option B: Half Cut (Sticker Kiss Cut) */}
              <div className={`p-4 rounded-2xl border transition-all ${
                hasHalfCut 
                  ? 'bg-orange-50/80 dark:bg-orange-950/40 border-orange-500 dark:border-orange-600' 
                  : 'bg-slate-50/70 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800'
              }`}>
                <label className="flex items-start sm:items-center gap-3 cursor-pointer select-none min-w-0">
                  <input
                    type="checkbox"
                    checked={hasHalfCut}
                    disabled={currentSizeDef.cutting === null}
                    onChange={(e) => setHasHalfCut(e.target.checked)}
                    className="w-5 h-5 rounded text-orange-600 border-slate-300 focus:ring-orange-500 cursor-pointer disabled:opacity-40 shrink-0 mt-0.5 sm:mt-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-sm text-slate-900 dark:text-white">
                        Half Cut (Sticker Kiss Cut)
                      </span>
                      {currentSizeDef.cutting !== null ? (
                        <span className="text-[11px] bg-orange-100 dark:bg-orange-950/70 text-orange-800 dark:text-orange-300 px-2.5 py-0.5 rounded-full font-bold">
                          {isApproved ? `+₹${currentSizeDef.cutting} / sheet` : 'Member Rate'}
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-400 italic">
                          {isApproved
                            ? `Available on Sticker Sheet & Opaque/Transparent (+₹${activeMediaList.flatMap(m => m.sizes.map(s => s.cutting)).find((v): v is number => v !== null && v !== undefined) ?? 8} / sheet)`
                            : 'Available on Sticker Sheet & Opaque/Transparent media'}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Machine kiss-cuts around sticker shapes while keeping the back release liner sheet intact for easy peeling.
                    </p>
                  </div>
                </label>
              </div>

              {/* Option C: Full Cut & Creasing */}
              {fullCutEnabled && (
                <div className={`p-4 rounded-2xl border transition-all ${
                  hasFullCutCreasing 
                    ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-500 dark:border-blue-600' 
                    : 'bg-slate-50/70 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800'
                }`}>
                  <label className="flex items-start sm:items-center gap-3 cursor-pointer select-none min-w-0">
                    <input
                      type="checkbox"
                      checked={hasFullCutCreasing}
                      onChange={(e) => setHasFullCutCreasing(e.target.checked)}
                      className="w-5 h-5 rounded text-blue-600 border-slate-300 focus:ring-blue-500 cursor-pointer shrink-0 mt-0.5 sm:mt-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm text-slate-900 dark:text-white">
                          {printingConfig.fullCutCreasingLabel || 'Full Cut & Creasing / Scoring'}
                        </span>
                        <span className="text-[11px] bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 px-2.5 py-0.5 rounded-full font-bold">
                          {isApproved ? `+₹${fullCutUnitRate.toFixed(2)} / sheet` : 'Member Rate'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {printingConfig.fullCutCreasingDesc || 'Machine guillotine trim to final dimensions and mechanical fold scoring for invitations, brochures, and cards.'}
                      </p>
                    </div>
                  </label>
                </div>
              )}

              {/* Option D+: Dynamic Extra Finishing / Printing Services added from Admin Panel */}
              {activeExtraServices.map((svc) => {
                const isChecked = selectedExtraIds.includes(svc.id);
                const isPerQty = svc.pricingMode === 'per_qty';
                const svcQty = getSvcQty(svc.id);
                return (
                  <div
                    key={svc.id}
                    className={`p-3.5 sm:p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isChecked
                        ? 'bg-indigo-50/80 dark:bg-indigo-950/40 border-indigo-500 dark:border-indigo-600'
                        : 'bg-slate-50/70 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <label className="flex items-start sm:items-center gap-3 cursor-pointer select-none min-w-0 flex-1">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleExtraService(svc.id)}
                        className="w-5 h-5 rounded text-indigo-600 border-slate-300 focus:ring-indigo-500 cursor-pointer shrink-0 mt-0.5 sm:mt-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-sm text-slate-900 dark:text-white">
                            {svc.name}
                          </span>
                          <span className="text-[11px] bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 px-2.5 py-0.5 rounded-full font-bold">
                            {isApproved
                              ? `+₹${Number(svc.price).toFixed(2)} ${
                                  svc.pricingMode === 'per_order'
                                    ? '(flat per order)'
                                    : isPerQty
                                    ? '/ page'
                                    : '/ sheet'
                                }`
                              : 'Member Rate'}
                          </span>
                        </div>
                        {svc.description && (
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                            {svc.description}
                          </p>
                        )}
                      </div>
                    </label>

                    {isPerQty && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-2 self-end sm:self-center shrink-0 pl-8 sm:pl-0"
                      >
                        <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                          Qty:
                        </span>
                        <div className="flex items-center border border-indigo-200 dark:border-indigo-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900 shadow-2xs">
                          <button
                            type="button"
                            onClick={() => setExtraServiceQty(svc.id, Math.max(1, svcQty - 1))}
                            className="px-2.5 py-1.5 text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-800 cursor-pointer"
                            aria-label={`Decrease ${svc.name} quantity`}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <input
                            type="number"
                            min="1"
                            value={svcQty}
                            onChange={(e) => setExtraServiceQty(svc.id, parseInt(e.target.value, 10) || 1)}
                            className="w-12 text-center text-xs font-extrabold text-slate-900 dark:text-white bg-transparent outline-none py-1"
                            aria-label={`${svc.name} quantity`}
                          />
                          <button
                            type="button"
                            onClick={() => setExtraServiceQty(svc.id, svcQty + 1)}
                            className="px-2.5 py-1.5 text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-800 cursor-pointer"
                            aria-label={`Increase ${svc.name} quantity`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        {isApproved && isChecked && (
                          <span className="text-xs font-extrabold text-indigo-700 dark:text-indigo-300 min-w-[46px] text-right">
                            ₹{(Number(svc.price) * svcQty).toFixed(0)}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

            </div>
          </div>

          {/* STEP 4: QUANTITY & DYNAMIC PRICING FORMULA */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors min-w-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                  4
                </span>
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    Quantity & Live Pricing Breakdown
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Formula: Price = Unit Cost × Quantity (Instant live updates)
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-2">
              
              {/* Quantity Stepper */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Order Quantity (Sheets)
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center border border-slate-300 dark:border-slate-700 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-800">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 5))}
                      className="p-3 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-20 text-center font-extrabold text-slate-900 dark:text-white bg-transparent outline-none text-base"
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 5)}
                      className="p-3 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Preset chips */}
                  <div className="flex gap-1">
                    {[10, 25, 50, 100].map(cnt => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => setQuantity(cnt)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                          quantity === cnt 
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-transparent shadow-xs' 
                            : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                        }`}
                      >
                        {cnt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dynamic Calculation Summary Card (Gated for Approved Registered Users) */}
              {isApproved ? (
                <div className="bg-gradient-to-br from-blue-50/80 to-indigo-50/50 dark:from-slate-800/90 dark:to-blue-950/40 p-4 rounded-2xl border border-blue-200/80 dark:border-blue-900/60 shadow-xs">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-slate-600 dark:text-slate-300">
                      <span>Base Print Cost:</span>
                      <span>₹{baseCost.toFixed(2)}</span>
                    </div>
                    {laminationCost > 0 && (
                      <div className="flex justify-between text-slate-600 dark:text-slate-300">
                        <span>{laminationType} Lamination:</span>
                        <span>+₹{laminationCost.toFixed(2)}</span>
                      </div>
                    )}
                    {halfCutCost > 0 && (
                      <div className="flex justify-between text-slate-600 dark:text-slate-300">
                        <span>Kiss-Cut (Half Cut):</span>
                        <span>+₹{halfCutCost.toFixed(2)}</span>
                      </div>
                    )}
                    {fullCutCost > 0 && (
                      <div className="flex justify-between text-slate-600 dark:text-slate-300">
                        <span>{printingConfig.fullCutCreasingLabel || 'Full Cut & Creasing'}:</span>
                        <span>+₹{fullCutCost.toFixed(2)}</span>
                      </div>
                    )}
                    {chosenExtraServices.filter(s => s.pricingMode !== 'per_order' && s.pricingMode !== 'per_qty').map(svc => (
                      <div key={svc.id} className="flex justify-between text-slate-600 dark:text-slate-300">
                        <span>{svc.name}:</span>
                        <span>+₹{Number(svc.price).toFixed(2)}</span>
                      </div>
                    ))}

                    <div className="pt-2 border-t border-blue-200 dark:border-slate-700 flex justify-between items-baseline">
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        Unit Cost:
                      </span>
                      <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                        ₹{unitCost.toFixed(2)} / sheet
                      </span>
                    </div>

                    {chosenExtraServices.filter(s => s.pricingMode === 'per_qty').map(svc => {
                      const q = getSvcQty(svc.id);
                      return (
                        <div key={svc.id} className="flex justify-between text-slate-600 dark:text-slate-300 pt-1">
                          <span>{svc.name} (₹{Number(svc.price).toFixed(2)} × {q}):</span>
                          <span>+₹{(Number(svc.price) * q).toFixed(2)}</span>
                        </div>
                      );
                    })}

                    {chosenExtraServices.filter(s => s.pricingMode === 'per_order').map(svc => (
                      <div key={svc.id} className="flex justify-between text-slate-600 dark:text-slate-300 pt-1">
                        <span>{svc.name} (Flat Service Fee):</span>
                        <span>+₹{Number(svc.price).toFixed(2)}</span>
                      </div>
                    ))}

                    <div className="pt-1 flex justify-between items-baseline">
                      <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                        Total Order Amount:
                      </span>
                      <div className="text-right">
                        <span className="font-extrabold text-xl sm:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-600 to-red-600">
                          ₹{totalAmount.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[10px] text-slate-400 block font-medium">
                          (₹{unitCost.toFixed(2)} × {quantity} sheets{fixedExtrasTotal > 0 ? ` + ₹${fixedExtrasTotal.toFixed(0)} addons` : ''})
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-50 dark:bg-slate-800/70 p-5 rounded-2xl border border-blue-200 dark:border-blue-900/60 text-center space-y-2.5">
                  <div className="w-10 h-10 mx-auto rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    {isPending ? <Clock className="w-5 h-5 text-amber-500" /> : <Lock className="w-5 h-5" />}
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                    {isPending
                      ? 'Account Pending Admin Approval'
                      : 'Login / Register to View Printing Prices'}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    {isPending
                      ? 'એડમિન અપ્રૂવલ મળ્યા પછી જ પ્રિન્ટિંગ ભાવ અને ઓર્ડરની સુવિધા ખુલશે.'
                      : 'પ્રિન્ટિંગ ભાવ માત્ર રજીસ્ટર અને એડમિન-અપ્રૂવ્ડ યુઝર્સ જ જોઈ શકે છે.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => onRequireAuth && onRequireAuth()}
                    className="inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>{isLoggedIn ? 'Check Approval Status' : 'Register / Login'}</span>
                  </button>
                </div>
              )}

            </div>
          </div>

          {/* STEP 5: DESIGN FILE UPLOAD (ZIP, RAR, PDF, CDR, PSD, AI, JPG, PNG) */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-xs shrink-0">
                  5
                </span>
                <div className="min-w-0">
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    Upload Print Design Files
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Accepts ZIP, RAR, PDF, CDR, PSD, AI, JPG, PNG (Max 100MB per file)
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                {uploadedFiles.length} {uploadedFiles.length === 1 ? 'file' : 'files'} attached
              </span>
            </div>

            {/* Hidden file input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              multiple
              accept=".zip,.rar,.pdf,.cdr,.psd,.ai,.jpg,.jpeg,.png"
              className="hidden"
            />

            {/* Dropzone button */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-blue-300 dark:border-blue-900/60 hover:border-blue-600 dark:hover:border-blue-400 bg-blue-50/30 dark:bg-blue-950/20 rounded-2xl p-4 sm:p-6 text-center cursor-pointer transition-all hover:scale-[1.005]"
            >
              <UploadCloud className="w-10 h-10 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
              <p className="font-bold text-sm text-slate-800 dark:text-slate-200">
                Click here or drag & drop design files to upload
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Supported formats: <span className="font-bold text-blue-700 dark:text-blue-300">.ZIP, .RAR, .PDF, .CDR, .PSD, .AI, .JPG, .PNG</span>
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Ensure fonts in vector files (CDR, AI) are converted to curves/outlines.
              </p>
            </div>

            {fileError && (
              <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{fileError}</span>
              </div>
            )}

            {/* Uploaded Files List */}
            {uploadedFiles.length > 0 && (
              <div className="space-y-2 pt-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Attached Files ({uploadedFiles.length})
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {uploadedFiles.map((file, idx) => {
                    const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
                    return (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/80"
                      >
                        <div className="flex items-center gap-2.5 overflow-hidden">
                          {file.previewUrl ? (
                            <img src={file.previewUrl} alt={file.name} className="w-8 h-8 rounded object-cover shrink-0" />
                          ) : file.extension === '.pdf' ? (
                            <div className="w-8 h-8 rounded bg-red-100 text-red-700 flex items-center justify-center font-bold text-[10px] shrink-0">
                              PDF
                            </div>
                          ) : ['.zip', '.rar'].includes(file.extension) ? (
                            <div className="w-8 h-8 rounded bg-orange-100 text-orange-800 flex items-center justify-center font-bold text-[10px] shrink-0">
                              ZIP
                            </div>
                          ) : ['.cdr', '.ai', '.psd'].includes(file.extension) ? (
                            <div className="w-8 h-8 rounded bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-[10px] shrink-0">
                              {file.extension.replace('.', '').toUpperCase()}
                            </div>
                          ) : (
                            <FileText className="w-6 h-6 text-slate-500 shrink-0" />
                          )}

                          <div className="overflow-hidden">
                            <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate" title={file.name}>
                              {file.name}
                            </p>
                            <span className="text-[10px] text-slate-400">{sizeMb} MB</span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFile(idx)}
                          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition-colors cursor-pointer"
                          title="Remove file"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Design Notes */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Design & Printing Instructions (Optional)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                placeholder="e.g. Cut 3mm inside safe margin, maintain Pantone colors, package in sets of 50..."
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* ACTION BUTTONS & CHECKOUT STRIP */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/90 dark:border-slate-800 shadow-md space-y-4 transition-colors min-w-0">
            {isApproved ? (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">Total Calculation:</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-600 to-red-600">
                      ₹{totalAmount.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-slate-500">
                      (₹{unitCost.toFixed(2)} × {quantity} sheets{fixedExtrasTotal > 0 ? ` + ₹${fixedExtrasTotal.toFixed(0)} addons` : ''})
                    </span>
                  </div>
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-0.5">
                    ✓ Instant Dynamic UPI Verification supported
                  </p>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex-1 sm:flex-none bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-bold py-3.5 px-6 rounded-2xl border border-slate-300 dark:border-slate-700 shadow-xs text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>Add to Cart</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      handleAddToCart();
                      if (onInstantCheckout) onInstantCheckout();
                    }}
                    className="flex-1 sm:flex-none bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-3.5 px-8 rounded-2xl shadow-lg shadow-orange-500/25 text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Proceed to UPI Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                    {isPending ? <Clock className="w-4 h-4 text-amber-500" /> : <Lock className="w-4 h-4 text-blue-600" />}
                    <span>
                      {isPending
                        ? 'Registration Under Admin Review'
                        : 'Registration & Admin Approval Required'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {isPending
                      ? 'એડમિન અપ્રૂવલ મળ્યા પછી જ તમે પ્રિન્ટિંગ ભાવ જોઈ શકશો અને ઓર્ડર આપી શકશો.'
                      : 'પ્રિન્ટિંગ ભાવ જોવા અને ઓર્ડર બુક કરવા માટે રજીસ્ટ્રેશન અથવા લોગિન કરવું ફરજિયાત છે.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onRequireAuth && onRequireAuth()}
                  className="w-full sm:w-auto bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold py-3.5 px-7 rounded-2xl shadow-lg shadow-blue-600/25 text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  <Lock className="w-4 h-4" />
                  <span>{isLoggedIn ? 'Check Approval Status' : 'Register / Login to Order'}</span>
                </button>
              </div>
            )}

            {successToast && (
              <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 rounded-xl text-xs flex items-center gap-2 font-bold animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Job added to your cart! You can review or proceed directly to instant UPI checkout.</span>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* FULLSCREEN ZOOM MODAL: Lets user view high-resolution infographic without any obstruction */}
      {zoomModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4">
          <div className="w-full max-w-5xl flex items-center justify-between pb-3 text-white">
            <div>
              <h3 className="font-bold text-base">{PRINT_SERVICE_SLIDES[activeImageIndex].title}</h3>
              <p className="text-xs text-slate-300">{PRINT_SERVICE_SLIDES[activeImageIndex].subtitle}</p>
            </div>
            <button
              onClick={() => setZoomModalOpen(false)}
              className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="max-w-5xl max-h-[82vh] w-full flex items-center justify-center overflow-hidden">
            <img
              src={PRINT_SERVICE_SLIDES[activeImageIndex].url}
              alt={PRINT_SERVICE_SLIDES[activeImageIndex].title}
              className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};

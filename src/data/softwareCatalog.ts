import { SoftwareItem } from '../types/software';

export const SOFTWARE_CATEGORIES = [
  {
    id: 'all',
    name: 'All Software & Tools',
    description: 'Complete suite of desktop apps and macOS Finder automations'
  },
  {
    id: 'Mac Apps',
    name: 'Mac Apps',
    description: 'Native macOS Universal & Apple Silicon desktop applications (.dmg)'
  },
  {
    id: 'Windows Apps',
    name: 'Windows Apps',
    description: 'Windows 10 & 11 x64 desktop installers (.exe)'
  },
  {
    id: 'Mac Quick Actions',
    name: 'Mac Quick Actions',
    description: 'One-click macOS Finder Automator workflows (.workflow)'
  }
] as const;

export const SOFTWARE_CATALOG: SoftwareItem[] = [
  {
    "id": "mac-akshar-sales",
    "slug": "akshar-sales-mac",
    "name": "Akshar Sales",
    "tagline": "Complete Quotation, Tax Invoice & GST Billing Desktop Suite",
    "shortDescription": "Create GST-ready invoices and quotations with embedded UPI QR codes, client ledgers, GSTR exports & 1-click WhatsApp PDF sharing.",
    "longDescription": "Akshar Sales is an offline-first desktop billing, quotation, and customer management suite built for print shops, studios, and commercial businesses. Generate itemized GST invoices and estimates, convert approved quotations into tax invoices in a single click, print dynamic UPI QR codes directly on bills, track customer payment balances, and export GSTR-1 / GSTR-3B summaries with automated SQLite backups.",
    "category": "Mac Apps",
    "subCategory": "Business & Billing",
    "platform": "macOS",
    "architecture": "Universal (Apple Silicon + Intel)",
    "version": "1.0.0",
    "bundleId": "com.aksharsales.desktop",
    "minOs": "macOS 11.0 Big Sur or later",
    "fileName": "Akshar Sales-1.0.0-universal.dmg",
    "fileFormat": "DMG",
    "iconUrl": "/software-assets/icons/akshar-sales-1.0.0-universal.png",
    "screenshots": [
      {
        "url": "/software-assets/screenshots/mac-akshar-sales.jpg",
        "caption": "Akshar Sales Dashboard — Quotations, Tax Invoices & Local SQLite Billing Workspace"
      },
      {
        "url": "/software-assets/screenshots/win-akshar-sales.jpg",
        "caption": "Cross-Platform Quotation & Invoice Layout"
      }
    ],
    "crossPlatformSlug": "akshar-sales-windows",
    "crossPlatformLabel": "Windows 10/11 (.exe)",
    "features": [
      "Quotations & GST Tax Invoices (CGST, SGST & IGST)",
      "1-Click Quotation to Invoice Conversion",
      "Dynamic Payment UPI QR printed directly on PDFs",
      "Customer & Product Catalog with HSN / GST slabs",
      "GSTR-1 & GSTR-3B Summary Exports & Encrypted DB Backups",
      "Direct WhatsApp PDF & Invoice Summary Sharing"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Apple Silicon (M1–M4) or Intel x64",
      "~250 MB free disk space"
    ],
    "howToInstall": [
      "Click the Download button above to download the .dmg disk image.",
      "Double-click the downloaded .dmg file in Finder to mount the installer volume.",
      "Drag the application icon into your Applications folder.",
      "On first launch, if macOS Gatekeeper asks to confirm, Right-Click (or Control-Click) the app in Applications and select Open."
    ],
    "developer": "Akshar PrintShop Pro",
    "featured": true,
    "fileSizeText": "189.14 MB",
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Akshar.Sales-1.0.0-universal.dmg",
    "localDownloadUrl": "/api/software/download/mac/Akshar Sales-1.0.0-universal.dmg"
  },
  {
    "id": "mac-qr-designer-pro",
    "slug": "qr-designer-pro-mac",
    "name": "QR Designer Pro",
    "tagline": "Visual Artistic QR Code Studio with Photo Blending & 4x Print Export",
    "shortDescription": "Create scannable artistic QR codes blended smoothly with portraits, brand logos, custom eye/dot shapes & 4x high-DPI print export.",
    "longDescription": "QR Designer Pro turns plain black-and-white QR codes into visually striking branded graphics. Blend customer photos or brand logos inside the QR matrix using precision Focus Masking, Feather Radius, Brightness/Contrast, and Finder Guard controls. Built-in real-time jsQR scan verification confirms 100% camera scannability before you export at up to 4x ultra-high resolution for cards, stickers, posters, and packaging.",
    "category": "Mac Apps",
    "subCategory": "Design & Print",
    "platform": "macOS",
    "architecture": "Universal (Apple Silicon + Intel)",
    "version": "1.0.0",
    "bundleId": "com.hiteshbhesaniya.qrdesignerpro",
    "minOs": "macOS 11.0 Big Sur or later",
    "fileName": "QR Designer Pro-1.0.0-universal.dmg",
    "fileFormat": "DMG",
    "iconUrl": "/software-assets/icons/qr-designer-pro-1.0.0-universal.png",
    "screenshots": [
      {
        "url": "/software-assets/screenshots/mac-qr-designer-pro.jpg",
        "caption": "QR Designer Pro Studio — Live Photo Mask Blending & Scannability Check"
      },
      {
        "url": "/software-assets/screenshots/win-qr-designer-pro.jpg",
        "caption": "QR Controls & High-DPI Card/Poster Output"
      }
    ],
    "crossPlatformSlug": "qr-designer-pro-windows",
    "crossPlatformLabel": "Windows 10/11 (.exe)",
    "features": [
      "Blend Photos & Brand Logos directly inside QR patterns",
      "Live jsQR Real-Time Scannability Verification Badge",
      "Adjustable Focus Shape, Feathering, Opacity & Finder Guard",
      "Custom Dot Colors, Background Colors & Gradient Presets",
      "Up to 4x Ultra-HD Print-Ready PNG Export for Cards & Posters",
      "Built-in Preset Template Gallery for Instant Styling"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Apple Silicon (M1–M4) or Intel x64",
      "~220 MB free disk space"
    ],
    "howToInstall": [
      "Click the Download button above to download the .dmg disk image.",
      "Double-click the downloaded .dmg file in Finder to mount the installer volume.",
      "Drag the application icon into your Applications folder.",
      "On first launch, if macOS Gatekeeper asks to confirm, Right-Click (or Control-Click) the app in Applications and select Open."
    ],
    "developer": "Hitesh Bhesaniya • Akshar PrintShop Pro",
    "featured": true,
    "fileSizeText": "176.30 MB",
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/QR.Designer.Pro-1.0.0-universal.dmg",
    "localDownloadUrl": "/api/software/download/mac/QR Designer Pro-1.0.0-universal.dmg"
  },
  {
    "id": "mac-label-studio",
    "slug": "label-studio-mac",
    "name": "Label Studio",
    "tagline": "Amazon, Flipkart & Meesho Shipping Label Cropper & PDF Studio",
    "shortDescription": "Auto-extract, crop, sort by SKU/courier, detect duplicate orders, and prepare thermal 4×6 or A4 shipping label PDFs natively on macOS.",
    "longDescription": "Label Studio streamlines daily e-commerce dispatch for sellers on Amazon, Flipkart, and Meesho. Import bulk marketplace shipping PDFs and automatically crop each shipping label cleanly while removing wasted invoice margins. Built-in duplicate order detection prevents accidental double-shipping, while SKU & courier sorting organizes packets for rapid thermal 4×6 or A4 batch printing.",
    "category": "Mac Apps",
    "subCategory": "E-Commerce & Labels",
    "platform": "macOS",
    "architecture": "Native SwiftUI (Apple Silicon + Intel)",
    "version": "1.0.26",
    "bundleId": "com.stagato.labelstudio",
    "minOs": "macOS 13.0 Ventura or later",
    "fileName": "LabelStudio.dmg",
    "fileFormat": "DMG",
    "iconUrl": "/software-assets/icons/labelstudio.png",
    "screenshots": [
      {
        "url": "/software-assets/screenshots/mac-label-studio.jpg",
        "caption": "Label Studio — Amazon, Flipkart & Meesho Automated Label Cropper"
      },
      {
        "url": "/software-assets/screenshots/win-label-studio.jpg",
        "caption": "Thermal 4×6 Label Inspector & Batch PDF View"
      }
    ],
    "crossPlatformSlug": "label-studio-windows",
    "crossPlatformLabel": "Windows 10/11 (.exe)",
    "features": [
      "Dedicated extractors for Amazon, Flipkart, Meesho & Generic PDFs",
      "Automatic Duplicate Label Detector before printing",
      "Smart Sorting by SKU, Courier Partner & Orientation",
      "Ultra-lightweight native macOS PDFKit engine (~1.4 MB)",
      "Ready for 4×6 Thermal Label Printers & Multi-Up A4 Sheets",
      "Drag-and-drop multiple PDF invoices at once"
    ],
    "requirements": [
      "macOS 13.0 Ventura or later",
      "Lightweight Native Swift App (1.36 MB)"
    ],
    "howToInstall": [
      "Click the Download button above to download the .dmg disk image.",
      "Double-click the downloaded .dmg file in Finder to mount the installer volume.",
      "Drag the application icon into your Applications folder.",
      "On first launch, if macOS Gatekeeper asks to confirm, Right-Click (or Control-Click) the app in Applications and select Open."
    ],
    "developer": "Akshar PrintShop Pro",
    "featured": true,
    "fileSizeText": "1.36 MB",
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/LabelStudio.dmg",
    "localDownloadUrl": "/api/software/download/mac/LabelStudio.dmg"
  },
  {
    "id": "mac-pixel-grab",
    "slug": "pixel-grab-mac",
    "name": "Pixel Grab",
    "tagline": "Bulk Website Image Scraper, Asset Inspector & ZIP Archiver",
    "shortDescription": "Crawl any web page with deep headless rendering to inspect image dimensions/formats and download full-resolution assets as a ZIP.",
    "longDescription": "Pixel Grab extracts high-resolution product images, graphics, and SVG vectors from any webpage. Powered by an integrated headless Playwright crawler and Cheerio parser, it discovers lazy-loaded gallery photos, srcset high-DPI URLs, and background assets, automatically probes pixel dimensions, lets you filter by minimum width or format, and packages everything into an instant ZIP archive.",
    "category": "Mac Apps",
    "subCategory": "Social Media & Web",
    "platform": "macOS",
    "architecture": "Universal macOS",
    "version": "1.0.0",
    "bundleId": "com.pixelgrab.app",
    "minOs": "macOS 11.0 Big Sur or later",
    "fileName": "Pixel Grab.dmg",
    "fileFormat": "DMG",
    "iconUrl": "/software-assets/icons/pixel-grab.png",
    "screenshots": [
      {
        "url": "/software-assets/screenshots/mac-pixel-grab.jpg",
        "caption": "Pixel Grab — Deep Page Crawler, Resolution Filter & Batch ZIP Download"
      }
    ],
    "features": [
      "Deep headless page crawl (discovers lazy-loaded & JS-rendered images)",
      "Automatic pixel width/height probing before downloading",
      "Filter extracted images by resolution and format (JPG, PNG, WebP, SVG)",
      "Visual gallery selector with Select All / Clear controls",
      "1-click streaming .ZIP batch download",
      "Built-in local Node/Playwright extraction engine"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Active internet connection",
      "~150 MB free disk space"
    ],
    "howToInstall": [
      "Click the Download button above to download the .dmg disk image.",
      "Double-click the downloaded .dmg file in Finder to mount the installer volume.",
      "Drag the application icon into your Applications folder.",
      "On first launch, if macOS Gatekeeper asks to confirm, Right-Click (or Control-Click) the app in Applications and select Open."
    ],
    "developer": "Akshar PrintShop Pro",
    "featured": true,
    "fileSizeText": "114.29 MB",
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Pixel.Grab.dmg",
    "localDownloadUrl": "/api/software/download/mac/Pixel Grab.dmg"
  },
  {
    "id": "mac-promptplayer",
    "slug": "promptplayer-mac",
    "name": "PromptPlayer",
    "tagline": "Bulk AI Prompt Playlist, Gemini Refiner & ChatGPT Auto-Play",
    "shortDescription": "Import hundreds of prompts (.docx, .csv, .txt), refine them with Gemini AI & Master Style rules, and auto-play step-by-step into ChatGPT.",
    "longDescription": "PromptPlayer is a desktop workflow multiplier built for AI designers and creators generating large batches of artwork or text prompts. Ingest prompt sheets directly from Word (.docx), CSV, Markdown, or TXT files, automatically detect and expand short outlines with Google Gemini AI, append a consistent Master Style prompt and target dimensions, and queue prompts into ChatGPT via Manual Mode or timed Auto-Play.",
    "category": "Mac Apps",
    "subCategory": "AI & Automation",
    "platform": "macOS",
    "architecture": "Universal macOS",
    "version": "1.0.0",
    "bundleId": "com.promptplayer.app",
    "minOs": "macOS 10.15 Catalina or later",
    "fileName": "PromptPlayer.dmg",
    "fileFormat": "DMG",
    "iconUrl": "/software-assets/icons/promptplayer.png",
    "screenshots": [
      {
        "url": "/software-assets/screenshots/mac-promptplayer.jpg",
        "caption": "PromptPlayer — Bulk Source Ingestion, Gemini AI Refinement & ChatGPT Auto-Play"
      }
    ],
    "features": [
      "Import bulk prompts from .docx, .csv, .json, .md, and .txt files",
      "AI Refinement powered by Gemini API to auto-expand incomplete prompts",
      "Master Prompt & Target Dimension constraints appended automatically",
      "Manual Mode, Timer Auto-Play & Loop Playlist playback controls",
      "Switch seamlessly between Focus View, Grid View & Compact View",
      "1-click Copy & Send to ChatGPT directly in Chrome"
    ],
    "requirements": [
      "macOS 10.15 or later",
      "Optional Gemini API Key for AI refinement",
      "~200 MB free disk space"
    ],
    "howToInstall": [
      "Click the Download button above to download the .dmg disk image.",
      "Double-click the downloaded .dmg file in Finder to mount the installer volume.",
      "Drag the application icon into your Applications folder.",
      "On first launch, if macOS Gatekeeper asks to confirm, Right-Click (or Control-Click) the app in Applications and select Open."
    ],
    "developer": "Akshar PrintShop Pro",
    "featured": true,
    "fileSizeText": "180.48 MB",
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/PromptPlayer.dmg",
    "localDownloadUrl": "/api/software/download/mac/PromptPlayer.dmg"
  },
  {
    "id": "mac-instagrab",
    "slug": "instagrab-mac",
    "name": "InstaGrab Pro",
    "tagline": "macOS Instagram HD Photo, Carousel Album & Reels Downloader",
    "shortDescription": "Save full-resolution Instagram photos, multi-slide carousels, profile pictures & 1080p Reels neatly organized by creator handle.",
    "longDescription": "InstaGrab Pro is a fast native macOS utility for downloading Instagram posts, carousel albums, full-HD Reels, and profile media without watermarks. Supports individual post URLs as well as full profile batch fetching, and includes optional in-app Instagram session login so you can access content from private accounts you follow.",
    "category": "Mac Apps",
    "subCategory": "Social Media & Web",
    "platform": "macOS",
    "architecture": "Native macOS (Apple Silicon + Intel)",
    "version": "1.1.0",
    "bundleId": "com.instagrab.macos",
    "minOs": "macOS 13.0 Ventura or later",
    "fileName": "InstaGrab-Installer.dmg",
    "fileFormat": "DMG",
    "iconUrl": "/software-assets/icons/instagrab-installer.png",
    "screenshots": [
      {
        "url": "/software-assets/screenshots/mac-instagrab.jpg",
        "caption": "InstaGrab Pro — Fetch Instagram Profiles, Albums & Reels in Original Quality"
      }
    ],
    "features": [
      "Download single posts, multi-photo carousel albums & full-HD Reels",
      "Profile batch mode to archive posts and Reels from any public creator",
      "In-app Instagram session support for followed private accounts",
      "Saves full-resolution JPEG images & original MP4 videos",
      "Lightweight native macOS app (~2.1 MB)"
    ],
    "requirements": [
      "macOS 13.0 Ventura or later",
      "Active internet connection"
    ],
    "howToInstall": [
      "Click the Download button above to download the .dmg disk image.",
      "Double-click the downloaded .dmg file in Finder to mount the installer volume.",
      "Drag the application icon into your Applications folder.",
      "On first launch, if macOS Gatekeeper asks to confirm, Right-Click (or Control-Click) the app in Applications and select Open."
    ],
    "developer": "Akshar PrintShop Pro",
    "fileSizeText": "2.09 MB",
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/InstaGrab-Installer.dmg",
    "localDownloadUrl": "/api/software/download/mac/InstaGrab-Installer.dmg"
  },
  {
    "id": "mac-instawrite",
    "slug": "instawrite-mac",
    "name": "InstaWrite",
    "tagline": "AI Instagram Caption & Trending Hashtag Batch Generator",
    "shortDescription": "Point to a folder of product photos or videos (JPG, HEIC, MP4, MOV) and generate engaging Instagram captions & hashtags in batch.",
    "longDescription": "InstaWrite helps print shops, photographers, and creators write ready-to-post Instagram captions and curated hashtag groups across entire folders of media at once. Drop or select a directory containing photos or videos (JPG, PNG, HEIC, WEBP, MP4, MOV, AVI, MKV) and run batch AI analysis to prepare polished social descriptions in seconds.",
    "category": "Mac Apps",
    "subCategory": "AI & Automation",
    "platform": "macOS",
    "architecture": "Native macOS (Apple Silicon + Intel)",
    "version": "3.0",
    "bundleId": "com.hiteshbhesaniya.instawrite",
    "minOs": "macOS 12.0 Monterey or later",
    "fileName": "InstaWrite.dmg",
    "fileFormat": "DMG",
    "iconUrl": "/software-assets/icons/instawrite.png",
    "screenshots": [
      {
        "url": "/software-assets/screenshots/mac-instawrite.jpg",
        "caption": "InstaWrite v3.0 — Batch Photo & Video Caption Queue for Creators"
      }
    ],
    "features": [
      "Supports 8 image & video formats: JPG, PNG, HEIC, WEBP, MP4, MOV, AVI, MKV",
      "Automated Batch Folder Processing Queue",
      "Generates structured Instagram captions paired with relevant hashtags",
      "1-click Reveal in Finder for processed media",
      "Lightweight native macOS app (3.74 MB)"
    ],
    "requirements": [
      "macOS 12.0 Monterey or later",
      "AI API key in Preferences",
      "Internet connection"
    ],
    "howToInstall": [
      "Click the Download button above to download the .dmg disk image.",
      "Double-click the downloaded .dmg file in Finder to mount the installer volume.",
      "Drag the application icon into your Applications folder.",
      "On first launch, if macOS Gatekeeper asks to confirm, Right-Click (or Control-Click) the app in Applications and select Open."
    ],
    "developer": "Hitesh Bhesaniya • Akshar PrintShop Pro",
    "fileSizeText": "3.74 MB",
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/InstaWrite.dmg",
    "localDownloadUrl": "/api/software/download/mac/InstaWrite.dmg"
  },
  {
    "id": "mac-chatgpt-downloader",
    "slug": "chatgpt-share-downloader-mac",
    "name": "ChatGPT Share Downloader",
    "tagline": "Archive Shared ChatGPT Conversations & Full-Res Generated Images",
    "shortDescription": "Paste ChatGPT share URLs to save clean offline HTML conversation transcripts along with every generated full-res CDN image and prompt text.",
    "longDescription": "ChatGPT Share Downloader lets you back up shared ChatGPT links permanently onto your Mac. Paste one or multiple share URLs to export cleanly formatted HTML transcripts (distinguishing User and Assistant turns) alongside all full-resolution AI-generated images downloaded directly from CDN and tagged with the exact user prompt text.",
    "category": "Mac Apps",
    "subCategory": "AI & Automation",
    "platform": "macOS",
    "architecture": "Native Swift macOS",
    "version": "2.0",
    "bundleId": "com.chatgpt.downloader",
    "minOs": "macOS 11.0 Big Sur or later",
    "fileName": "ChatGPTDownloader.dmg",
    "fileFormat": "DMG",
    "iconUrl": "/software-assets/icons/chatgptdownloader.png",
    "screenshots": [
      {
        "url": "/software-assets/screenshots/mac-chatgpt-downloader.jpg",
        "caption": "ChatGPT Share Downloader — Offline HTML Transcript & Image Extractor"
      }
    ],
    "features": [
      "Batch paste multiple ChatGPT Share URLs at once",
      "Exports clean color-coded HTML conversation archive (User / Assistant)",
      "Automatically grabs full-resolution generated CDN images",
      "Saves the exact user prompt text beside every downloaded image",
      "1-click shortcut to Open GPT Downloads Folder in Finder"
    ],
    "requirements": [
      "macOS 11.0 Big Sur or later",
      "Valid ChatGPT Share URLs (chatgpt.com/share/...)"
    ],
    "howToInstall": [
      "Click the Download button above to download the .dmg disk image.",
      "Double-click the downloaded .dmg file in Finder to mount the installer volume.",
      "Drag the application icon into your Applications folder.",
      "On first launch, if macOS Gatekeeper asks to confirm, Right-Click (or Control-Click) the app in Applications and select Open."
    ],
    "developer": "Akshar PrintShop Pro",
    "fileSizeText": "2.88 MB",
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/ChatGPTDownloader.dmg",
    "localDownloadUrl": "/api/software/download/mac/ChatGPTDownloader.dmg"
  },
  {
    "id": "mac-image-resizer",
    "slug": "image-resizer-mac",
    "name": "Image Resizer",
    "tagline": "Fast Native macOS Batch Photo Resizer & JPEG Converter",
    "shortDescription": "Drag & drop JPG, PNG, WebP, TIFF & HEIC images to batch resize dimensions and optimize file size natively using macOS sips.",
    "longDescription": "Image Resizer provides a fast, zero-bloat native macOS workflow for resizing batches of print proofs, product photos, or website assets. Simply drag and drop JPG, PNG, WebP, TIFF, or HEIC images, select your target dimension preset, and convert/resize cleanly with Apple's built-in high-speed sips imaging engine.",
    "category": "Mac Apps",
    "subCategory": "Image Utilities",
    "platform": "macOS",
    "architecture": "Native SwiftUI (macOS 13+)",
    "version": "1.0.0",
    "bundleId": "com.bhesaniya.imageresizer",
    "minOs": "macOS 13.0 Ventura or later",
    "fileName": "ImageResizer.dmg",
    "fileFormat": "DMG",
    "iconUrl": "/software-assets/icons/imageresizer.png",
    "screenshots": [
      {
        "url": "/software-assets/screenshots/mac-image-resizer.jpg",
        "caption": "Image Resizer — Drag-and-Drop Native macOS Batch JPEG Converter"
      }
    ],
    "features": [
      "Supports JPG, PNG, WebP, TIFF & Apple HEIC formats",
      "Powered by native macOS sips imaging engine for instant batch speed",
      "Configurable default target dimension presets",
      "Converts images cleanly to optimized JPEG for predictable file size",
      "Tiny 2.49 MB native footprint with zero background bloat"
    ],
    "requirements": [
      "macOS 13.0 Ventura or later",
      "Native Apple Silicon / Intel"
    ],
    "howToInstall": [
      "Click the Download button above to download the .dmg disk image.",
      "Double-click the downloaded .dmg file in Finder to mount the installer volume.",
      "Drag the application icon into your Applications folder.",
      "On first launch, if macOS Gatekeeper asks to confirm, Right-Click (or Control-Click) the app in Applications and select Open."
    ],
    "developer": "Hitesh Bhesaniya • Akshar PrintShop Pro",
    "fileSizeText": "2.49 MB",
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/ImageResizer.dmg",
    "localDownloadUrl": "/api/software/download/mac/ImageResizer.dmg"
  },
  {
    "id": "win-akshar-sales",
    "slug": "akshar-sales-windows",
    "name": "Akshar Sales (Windows)",
    "tagline": "Windows Quotation, GST Tax Invoice & Client Billing Suite",
    "shortDescription": "Full Windows 10/11 desktop setup for Akshar Sales: create GST invoices, quotations, dynamic UPI QR bills, client ledgers & GSTR reports.",
    "longDescription": "The official Windows 10/11 edition of Akshar Sales brings the complete quotation, tax invoicing, and customer ledger studio to any Windows PC. Work 100% offline with built-in SQLite database storage, generate GST invoices featuring dynamic UPI payment QR codes, convert estimates into invoices in one click, and share PDF bills via WhatsApp.",
    "category": "Windows Apps",
    "subCategory": "Business & Billing",
    "platform": "Windows",
    "architecture": "Windows x64 (NSIS Setup Installer)",
    "version": "1.0.0",
    "minOs": "Windows 10 / Windows 11 (64-bit)",
    "fileName": "Akshar Sales Setup 1.0.0.exe",
    "fileFormat": "EXE",
    "iconUrl": "/software-assets/icons/akshar-sales-1.0.0-universal.png",
    "screenshots": [
      {
        "url": "/software-assets/screenshots/win-akshar-sales.jpg",
        "caption": "Akshar Sales for Windows — Quotations, Tax Invoices & UPI QR Billing"
      },
      {
        "url": "/software-assets/screenshots/mac-akshar-sales.jpg",
        "caption": "Dashboard Analytics & Document Management"
      }
    ],
    "crossPlatformSlug": "akshar-sales-mac",
    "crossPlatformLabel": "macOS Universal (.dmg)",
    "features": [
      "Full Offline GST Billing, Quotations & Delivery Challans",
      "Automatic CGST / SGST / IGST calculations & HSN directory",
      "Dynamic UPI QR code embedded directly on printed PDF invoices",
      "1-Click Quotation to Tax Invoice Conversion",
      "GSTR-1 & GSTR-3B Report Exports + Instant Backup & Restore"
    ],
    "requirements": [
      "Windows 10 or Windows 11 (64-bit)",
      "4 GB RAM minimum",
      "~200 MB free disk space"
    ],
    "howToInstall": [
      "Click the Download button above to download the Windows Setup (.exe) installer.",
      "Double-click the downloaded .exe file to launch the setup wizard.",
      "If Windows SmartScreen appears, click 'More info' → 'Run anyway'.",
      "Follow the on-screen steps to install and launch from the Desktop or Start Menu."
    ],
    "developer": "Akshar PrintShop Pro",
    "featured": true,
    "fileSizeText": "97.89 MB",
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Akshar.Sales.Setup.1.0.0.exe",
    "localDownloadUrl": "/api/software/download/win/Akshar Sales Setup 1.0.0.exe"
  },
  {
    "id": "win-label-studio",
    "slug": "label-studio-windows",
    "name": "Label Studio (Windows)",
    "tagline": "Windows E-Commerce Shipping Label Cropper & Thermal PDF Suite",
    "shortDescription": "Automatically extract, crop, deduplicate, and sort Amazon, Flipkart & Meesho shipping labels for 4×6 thermal & A4 printing on Windows.",
    "longDescription": "Label Studio for Windows makes marketplace order processing effortless on Windows 10 and 11 PCs. Drop downloaded shipping label PDFs from Amazon, Flipkart, or Meesho to automatically crop labels, group orders by SKU or courier, catch duplicate orders before dispatch, and print crisp 4×6 thermal sheets without manual cropping.",
    "category": "Windows Apps",
    "subCategory": "E-Commerce & Labels",
    "platform": "Windows",
    "architecture": "Windows x64 (Setup Installer)",
    "version": "1.0.0",
    "minOs": "Windows 10 / Windows 11 (64-bit)",
    "fileName": "Label Studio Setup 1.0.0.exe",
    "fileFormat": "EXE",
    "iconUrl": "/software-assets/icons/labelstudio.png",
    "screenshots": [
      {
        "url": "/software-assets/screenshots/win-label-studio.jpg",
        "caption": "Label Studio for Windows — Multi-Marketplace Label Extraction"
      },
      {
        "url": "/software-assets/screenshots/mac-label-studio.jpg",
        "caption": "Thermal 4×6 Print Layout & Duplicate Detection"
      }
    ],
    "crossPlatformSlug": "label-studio-mac",
    "crossPlatformLabel": "macOS Native (.dmg)",
    "features": [
      "Auto-detects Amazon, Flipkart, Meesho & custom shipping labels",
      "Duplicate order check prevents double-dispatch mistakes",
      "Instant 4×6 thermal printer & A4 multi-label PDF formatting",
      "Sort batch labels by SKU, product quantity, or courier partner",
      "Dedicated NSIS Windows desktop installer with Start Menu shortcut"
    ],
    "requirements": [
      "Windows 10 or Windows 11 (64-bit)",
      "~180 MB free disk space"
    ],
    "howToInstall": [
      "Click the Download button above to download the Windows Setup (.exe) installer.",
      "Double-click the downloaded .exe file to launch the setup wizard.",
      "If Windows SmartScreen appears, click 'More info' → 'Run anyway'.",
      "Follow the on-screen steps to install and launch from the Desktop or Start Menu."
    ],
    "developer": "Akshar PrintShop Pro",
    "featured": true,
    "fileSizeText": "92.50 MB",
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Label.Studio.Setup.1.0.0.exe",
    "localDownloadUrl": "/api/software/download/win/Label Studio Setup 1.0.0.exe"
  },
  {
    "id": "win-qr-designer-pro",
    "slug": "qr-designer-pro-windows",
    "name": "QR Designer Pro (Windows)",
    "tagline": "Windows Artistic QR Code Studio with Photo Blending & 4x Export",
    "shortDescription": "Design custom visual QR codes on Windows with photo focus masks, gradient dots, real-time scannability verification & 4x PNG export.",
    "longDescription": "The Windows edition of QR Designer Pro gives print shops, packaging designers, and marketers complete creative control over scannable QR artwork. Blend logos or customer photos into your QR codes, tune feathering and brightness, confirm instant readability with the built-in jsQR scanner check, and export high-DPI print assets up to 4x scale.",
    "category": "Windows Apps",
    "subCategory": "Design & Print",
    "platform": "Windows",
    "architecture": "Windows x64 (Setup Executable)",
    "version": "1.0.0",
    "minOs": "Windows 10 / Windows 11 (64-bit)",
    "fileName": "QR Designer Pro 1.0.0.exe",
    "fileFormat": "EXE",
    "iconUrl": "/software-assets/icons/qr-designer-pro-1.0.0-universal.png",
    "screenshots": [
      {
        "url": "/software-assets/screenshots/win-qr-designer-pro.jpg",
        "caption": "QR Designer Pro for Windows — Photo Mask Studio & jsQR Scan Check"
      },
      {
        "url": "/software-assets/screenshots/mac-qr-designer-pro.jpg",
        "caption": "High-DPI Print Export Controls"
      }
    ],
    "crossPlatformSlug": "qr-designer-pro-mac",
    "crossPlatformLabel": "macOS Universal (.dmg)",
    "features": [
      "Artistic QR blending with Photos, Logos & Focus Mask Feathering",
      "Live jsQR Verification confirms 100% phone scan reliability",
      "Card & Poster layout modes with full brightness/contrast controls",
      "4x High-Resolution Print PNG Export for Stickers, Visiting Cards & Flyers",
      "Zero cloud dependency — works completely offline on Windows"
    ],
    "requirements": [
      "Windows 10 or Windows 11 (64-bit)",
      "~160 MB free disk space"
    ],
    "howToInstall": [
      "Click the Download button above to download the Windows Setup (.exe) installer.",
      "Double-click the downloaded .exe file to launch the setup wizard.",
      "If Windows SmartScreen appears, click 'More info' → 'Run anyway'.",
      "Follow the on-screen steps to install and launch from the Desktop or Start Menu."
    ],
    "developer": "Hitesh Bhesaniya • Akshar PrintShop Pro",
    "featured": true,
    "fileSizeText": "79.01 MB",
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/QR.Designer.Pro.1.0.0.exe",
    "localDownloadUrl": "/api/software/download/win/QR Designer Pro 1.0.0.exe"
  },
  {
    "id": "qa-audio-trim",
    "slug": "qa-audio-trim",
    "name": "Audio Trim",
    "tagline": "macOS Finder Quick Action • Video & Audio",
    "shortDescription": "Interactive Finder Quick Action to trim audio files accurately with FFmpeg & FFprobe.",
    "longDescription": "Interactive Finder Quick Action to trim audio files accurately with FFmpeg & FFprobe. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Video & Audio",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Audio Trim.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "144 KB",
    "iconUrl": "/software-assets/quick-actions/audio-trim.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/audio-trim.png",
        "caption": "Audio Trim — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Audio.Trim.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Audio Trim.workflow",
    "features": [
      "Select audio files in Finder",
      "Uses FFprobe to read duration & FFmpeg to export trimmed audio losslessly",
      "Accepted Finder input: public.audio",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-beatmarkx",
    "slug": "qa-beatmarkx",
    "name": "BeatMarkx",
    "tagline": "macOS Finder Quick Action • Video & Audio",
    "shortDescription": "Analyze music tracks in Python and automatically detect beat markers for video edits.",
    "longDescription": "Analyze music tracks in Python and automatically detect beat markers for video edits. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Video & Audio",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "BeatMarkx.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "3.11 MB",
    "iconUrl": "/software-assets/quick-actions/beatmarkx.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/beatmarkx.png",
        "caption": "BeatMarkx — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/BeatMarkx.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/BeatMarkx.workflow",
    "features": [
      "Select audio tracks in Finder",
      "Detects beat timestamps using Python audio analysis",
      "Accepted Finder input: public.audio",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-clip-replace",
    "slug": "qa-clip-replace",
    "name": "Clip Replace (FCP)",
    "tagline": "macOS Finder Quick Action • Video & Audio",
    "shortDescription": "Automates Final Cut Pro clip replacement sequences using fast keyboard automation.",
    "longDescription": "Automates Final Cut Pro clip replacement sequences using fast keyboard automation. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Video & Audio",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Clip Replace.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "3.61 MB",
    "iconUrl": "/software-assets/quick-actions/clip-replace.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/clip-replace.png",
        "caption": "Clip Replace (FCP) — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Clip.Replace.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Clip Replace.workflow",
    "features": [
      "Built for Final Cut Pro editing timelines",
      "Automates timeline clip replacement keystrokes",
      "Accepted Finder input: All Finder items / Active app",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-compress",
    "slug": "qa-compress",
    "name": "Clean & Zip (BetterZip)",
    "tagline": "macOS Finder Quick Action • Files & Archives",
    "shortDescription": "Compresses selected Finder files and folders cleanly via BetterZip without macOS clutter.",
    "longDescription": "Compresses selected Finder files and folders cleanly via BetterZip without macOS clutter. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Files & Archives",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Compress.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "1.61 MB",
    "iconUrl": "/software-assets/quick-actions/compress.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/compress.png",
        "caption": "Clean & Zip (BetterZip) — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Compress.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Compress.workflow",
    "features": [
      "Works with any files or folders in Finder",
      "Uses BetterZip preset 'Clean and Zip'",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-conver-and-trim-audio",
    "slug": "qa-conver-and-trim-audio",
    "name": "Convert & Trim Audio",
    "tagline": "macOS Finder Quick Action • Video & Audio",
    "shortDescription": "All-in-one Quick Action to extract audio from video files or trim audio durations right from Finder.",
    "longDescription": "All-in-one Quick Action to extract audio from video files or trim audio durations right from Finder. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Video & Audio",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Conver & Trim Audio.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "173 KB",
    "iconUrl": "/software-assets/quick-actions/conver-and-trim-audio.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/conver-and-trim-audio.png",
        "caption": "Convert & Trim Audio — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Conver.and.Trim.Audio.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Conver & Trim Audio.workflow",
    "features": [
      "Supports movie & audio files",
      "Prompts between 'Extract Audio' and 'Trim Audio'",
      "Accepted Finder input: public.movie",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-conver-to-mp3",
    "slug": "qa-conver-to-mp3",
    "name": "Convert to MP3",
    "tagline": "macOS Finder Quick Action • Video & Audio",
    "shortDescription": "Quickly converts selected audio or video files into standard MP3 tracks saved alongside source files.",
    "longDescription": "Quickly converts selected audio or video files into standard MP3 tracks saved alongside source files. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Video & Audio",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Conver to MP3.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "1.49 MB",
    "iconUrl": "/software-assets/quick-actions/conver-to-mp3.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/conver-to-mp3.png",
        "caption": "Convert to MP3 — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Conver.to.MP3.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Conver to MP3.workflow",
    "features": [
      "Supports any media item in Finder",
      "Outputs clean .mp3 in the same directory",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-convert-jpg",
    "slug": "qa-convert-jpg",
    "name": "Convert to JPG",
    "tagline": "macOS Finder Quick Action • Image Processing",
    "shortDescription": "Batch convert PNG, HEIC, WebP, TIFF & other images into standard JPG format right from Finder.",
    "longDescription": "Batch convert PNG, HEIC, WebP, TIFF & other images into standard JPG format right from Finder. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Image Processing",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Convert JPG.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "486 KB",
    "iconUrl": "/software-assets/quick-actions/convert-jpg.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/convert-jpg.png",
        "caption": "Convert to JPG — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Convert.JPG.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Convert JPG.workflow",
    "features": [
      "Select multiple non-JPG images",
      "Automatically skips files that are already JPG/JPEG",
      "Accepted Finder input: public.image",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-convert-to-pdf",
    "slug": "qa-convert-to-pdf",
    "name": "Convert to PDF",
    "tagline": "macOS Finder Quick Action • PDF & Documents",
    "shortDescription": "Native macOS PDFKit & Quartz converter turning images, text, Markdown, RTF, or HTML into PDFs.",
    "longDescription": "Native macOS PDFKit & Quartz converter turning images, text, Markdown, RTF, or HTML into PDFs. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "PDF & Documents",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Convert to PDF.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "267 KB",
    "iconUrl": "/software-assets/quick-actions/convert-to-pdf.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/convert-to-pdf.png",
        "caption": "Convert to PDF — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Convert.to.PDF.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Convert to PDF.workflow",
    "features": [
      "Supports images (JPG, PNG, HEIC, WebP) and text/HTML/RTF",
      "Native Apple Quartz engine — no third-party app needed",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-convert-to-rupees-in-words",
    "slug": "qa-convert-to-rupees-in-words",
    "name": "Convert to Rupees in Words",
    "tagline": "macOS Finder Quick Action • Numbers & Productivity",
    "shortDescription": "Apple Numbers Quick Action that converts numeric rupee amounts in selected cells into Indian Rupees words.",
    "longDescription": "Apple Numbers Quick Action that converts numeric rupee amounts in selected cells into Indian Rupees words. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Numbers & Productivity",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Convert to Rupees in Words.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "175 KB",
    "iconUrl": "/software-assets/quick-actions/convert-to-rupees-in-words.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/convert-to-rupees-in-words.png",
        "caption": "Convert to Rupees in Words — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Convert.to.Rupees.in.Words.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Convert to Rupees in Words.workflow",
    "features": [
      "Works directly inside Apple Numbers",
      "Ideal for invoices, bills & accounting sheets (Lakhs/Crores format)",
      "Accepted Finder input: All Finder items / Active app",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-convert-to-wav",
    "slug": "qa-convert-to-wav",
    "name": "Convert to WAV",
    "tagline": "macOS Finder Quick Action • Video & Audio",
    "shortDescription": "Batch convert selected audio or video files into uncompressed studio-quality WAV audio.",
    "longDescription": "Batch convert selected audio or video files into uncompressed studio-quality WAV audio. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Video & Audio",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Convert to WAV.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "2.06 MB",
    "iconUrl": "/software-assets/quick-actions/convert-to-wav.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/convert-to-wav.png",
        "caption": "Convert to WAV — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Convert.to.WAV.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Convert to WAV.workflow",
    "features": [
      "Select audio/video files in Finder",
      "Powered by FFmpeg with clean WAV PCM output",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-encode-yif",
    "slug": "qa-encode-yif",
    "name": "Encode YIF (Social Video)",
    "tagline": "macOS Finder Quick Action • Video & Audio",
    "shortDescription": "Hardware-accelerated H.264 VideoToolbox encoder with presets for YouTube, Instagram Reels, Shorts & Facebook.",
    "longDescription": "Hardware-accelerated H.264 VideoToolbox encoder with presets for YouTube, Instagram Reels, Shorts & Facebook. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Video & Audio",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Encode YIF.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "2.44 MB",
    "iconUrl": "/software-assets/quick-actions/encode-yif.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/encode-yif.png",
        "caption": "Encode YIF (Social Video) — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Encode.YIF.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Encode YIF.workflow",
    "features": [
      "Right-click movie files in Finder",
      "Supports 30/60 fps presets for Reels & Shorts",
      "Accepted Finder input: public.movie",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-extract-jpgs-from-pdf",
    "slug": "qa-extract-jpgs-from-pdf",
    "name": "Extract JPGs from PDF",
    "tagline": "macOS Finder Quick Action • PDF & Documents",
    "shortDescription": "Extracts high-resolution JPG page images or embedded images from PDF files into a neat subfolder.",
    "longDescription": "Extracts high-resolution JPG page images or embedded images from PDF files into a neat subfolder. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "PDF & Documents",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Extract JPGs from PDF.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "2.10 MB",
    "iconUrl": "/software-assets/quick-actions/extract-jpgs-from-pdf.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/extract-jpgs-from-pdf.png",
        "caption": "Extract JPGs from PDF — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Extract.JPGs.from.PDF.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Extract JPGs from PDF.workflow",
    "features": [
      "Right-click any PDF document",
      "Creates an organized output folder beside your PDF",
      "Accepted Finder input: com.adobe.pdf",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-extract",
    "slug": "qa-extract",
    "name": "Extract & Trash Archive",
    "tagline": "macOS Finder Quick Action • Files & Archives",
    "shortDescription": "Quickly unpacks archives using BetterZip 'Extract & Trash' preset directly from Finder.",
    "longDescription": "Quickly unpacks archives using BetterZip 'Extract & Trash' preset directly from Finder. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Files & Archives",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Extract.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "1.64 MB",
    "iconUrl": "/software-assets/quick-actions/extract.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/extract.png",
        "caption": "Extract & Trash Archive — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Extract.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Extract.workflow",
    "features": [
      "Right-click ZIP/RAR/7z archives",
      "Extracts contents and cleans up archive via BetterZip",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-fcp-beatmark",
    "slug": "qa-fcp-beatmark",
    "name": "FCP BeatMark",
    "tagline": "macOS Finder Quick Action • Video & Audio",
    "shortDescription": "Generates Final Cut Pro beat marker XMLs with logarithmic sensitivity control for rhythmic edits.",
    "longDescription": "Generates Final Cut Pro beat marker XMLs with logarithmic sensitivity control for rhythmic edits. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Video & Audio",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "FCP BeatMark.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "3.90 MB",
    "iconUrl": "/software-assets/quick-actions/fcp-beatmark.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/fcp-beatmark.png",
        "caption": "FCP BeatMark — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/FCP.BeatMark.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/FCP BeatMark.workflow",
    "features": [
      "Select audio music tracks",
      "Sensitivity control 0.01 → 1.0 for clean FCP markers",
      "Accepted Finder input: public.audio",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-fcpx-clip-syncs",
    "slug": "qa-fcpx-clip-syncs",
    "name": "FCPx Clip Syncs",
    "tagline": "macOS Finder Quick Action • Video & Audio",
    "shortDescription": "Processes Final Cut Pro .fcpxml bundles to help organize and synchronize timeline clips cleanly.",
    "longDescription": "Processes Final Cut Pro .fcpxml bundles to help organize and synchronize timeline clips cleanly. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Video & Audio",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "FCPx Clip Syncs.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "137 KB",
    "iconUrl": "/software-assets/quick-actions/fcpx-clip-syncs.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/fcpx-clip-syncs.png",
        "caption": "FCPx Clip Syncs — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/FCPx.Clip.Syncs.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/FCPx Clip Syncs.workflow",
    "features": [
      "Right-click .fcpxml files or bundles",
      "Automates FCPXML path & clip handling",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-fcpx-scene-cut",
    "slug": "qa-fcpx-scene-cut",
    "name": "FCPx Scene Cut",
    "tagline": "macOS Finder Quick Action • Video & Audio",
    "shortDescription": "Detects scene changes inside video files with FFmpeg/FFprobe and outputs FCPX cut data.",
    "longDescription": "Detects scene changes inside video files with FFmpeg/FFprobe and outputs FCPX cut data. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Video & Audio",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "FCPx Scene Cut.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "3.91 MB",
    "iconUrl": "/software-assets/quick-actions/fcpx-scene-cut.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/fcpx-scene-cut.png",
        "caption": "FCPx Scene Cut — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/FCPx.Scene.Cut.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/FCPx Scene Cut.workflow",
    "features": [
      "Select movie files in Finder",
      "Uses FFmpeg scene detection + FFprobe metadata",
      "Accepted Finder input: public.movie",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-flipkart-image",
    "slug": "qa-flipkart-image",
    "name": "Flipkart Image Batcher",
    "tagline": "macOS Finder Quick Action • Files & Archives",
    "shortDescription": "Organizes selected product photos automatically into folders of 4 images each for Flipkart catalog uploads.",
    "longDescription": "Organizes selected product photos automatically into folders of 4 images each for Flipkart catalog uploads. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Files & Archives",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Flipkart Image.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "551 KB",
    "iconUrl": "/software-assets/quick-actions/flipkart-image.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/flipkart-image.png",
        "caption": "Flipkart Image Batcher — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Flipkart.Image.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Flipkart Image.workflow",
    "features": [
      "Select product images in Finder",
      "Groups strictly 4 images per numbered subfolder",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-image-convert",
    "slug": "qa-image-convert",
    "name": "Image Convert (Multi-Format)",
    "tagline": "macOS Finder Quick Action • Image Processing",
    "shortDescription": "Reliable Finder image converter with transparency handling using ImageMagick & QuickLook.",
    "longDescription": "Reliable Finder image converter with transparency handling using ImageMagick & QuickLook. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Image Processing",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Image Convert.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "4.08 MB",
    "iconUrl": "/software-assets/quick-actions/image-convert.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/image-convert.png",
        "caption": "Image Convert (Multi-Format) — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Image.Convert.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Image Convert.workflow",
    "features": [
      "Supports ImageMagick (magick/convert) & QuickLook",
      "Batch converts & resizes images cleanly",
      "Accepted Finder input: public.image",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-image-to-icons",
    "slug": "qa-image-to-icons",
    "name": "Image to ICNS Icon",
    "tagline": "macOS Finder Quick Action • Image Processing",
    "shortDescription": "Turns any selected Finder PNG/JPG artwork into a multi-size macOS .icns app icon.",
    "longDescription": "Turns any selected Finder PNG/JPG artwork into a multi-size macOS .icns app icon. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Image Processing",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Image To Icons.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "1.63 MB",
    "iconUrl": "/software-assets/quick-actions/image-to-icons.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/image-to-icons.png",
        "caption": "Image to ICNS Icon — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Image.To.Icons.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Image To Icons.workflow",
    "features": [
      "Select a single square image in Finder",
      "Outputs ready-to-use .icns icon in source folder",
      "Accepted Finder input: public.image",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-move",
    "slug": "qa-move",
    "name": "Quick Copy / Move",
    "tagline": "macOS Finder Quick Action • Files & Archives",
    "shortDescription": "Prompts to cleanly Copy or Move selected Finder items into a chosen target directory.",
    "longDescription": "Prompts to cleanly Copy or Move selected Finder items into a chosen target directory. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Files & Archives",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Move.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "280 KB",
    "iconUrl": "/software-assets/quick-actions/move.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/move.png",
        "caption": "Quick Copy / Move — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Move.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Move.workflow",
    "features": [
      "Select any files or folders",
      "Instant Copy vs Move dialog selector",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-organaze-folder",
    "slug": "qa-organaze-folder",
    "name": "Organize Folder by Year/Month",
    "tagline": "macOS Finder Quick Action • Files & Archives",
    "shortDescription": "Recursively sorts files inside a folder by Year and Month based on file modification dates.",
    "longDescription": "Recursively sorts files inside a folder by Year and Month based on file modification dates. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Files & Archives",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Organaze Folder.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "1.54 MB",
    "iconUrl": "/software-assets/quick-actions/organaze-folder.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/organaze-folder.png",
        "caption": "Organize Folder by Year/Month — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Organaze.Folder.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Organaze Folder.workflow",
    "features": [
      "Select folder in Finder",
      "Creates clean YYYY / MM Month folder hierarchy",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-organize-files",
    "slug": "qa-organize-files",
    "name": "Organize Files by Type",
    "tagline": "macOS Finder Quick Action • Files & Archives",
    "shortDescription": "Categorizes mixed Finder files automatically into Music, Pictures, Movies, Documents & Design folders.",
    "longDescription": "Categorizes mixed Finder files automatically into Music, Pictures, Movies, Documents & Design folders. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Files & Archives",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Organize Files.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "2.01 MB",
    "iconUrl": "/software-assets/quick-actions/organize-files.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/organize-files.png",
        "caption": "Organize Files by Type — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Organize.Files.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Organize Files.workflow",
    "features": [
      "Supports Audio, Images, Videos, Docs & Design files",
      "Instant zero-clutter Finder cleanup",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-organize-by-original-date",
    "slug": "qa-organize-by-original-date",
    "name": "Organize by Original Date",
    "tagline": "macOS Finder Quick Action • Files & Archives",
    "shortDescription": "Organizes selected files into '01 January 2025'-style month folders inside a destination you choose.",
    "longDescription": "Organizes selected files into '01 January 2025'-style month folders inside a destination you choose. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Files & Archives",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Organize by Original Date.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "2.49 MB",
    "iconUrl": "/software-assets/quick-actions/organize-by-original-date.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/organize-by-original-date.png",
        "caption": "Organize by Original Date — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Organize.by.Original.Date.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Organize by Original Date.workflow",
    "features": [
      "Reads original file creation date",
      "Clean 'MM Month YYYY' folder naming",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-rename-software-files",
    "slug": "qa-rename-software-files",
    "name": "Rename Software Files",
    "tagline": "macOS Finder Quick Action • Files & Archives",
    "shortDescription": "Cleans and standardizes software/asset file and folder names in batch directly from Finder.",
    "longDescription": "Cleans and standardizes software/asset file and folder names in batch directly from Finder. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Files & Archives",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Rename Software Files.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "178 KB",
    "iconUrl": "/software-assets/quick-actions/rename-software-files.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/rename-software-files.png",
        "caption": "Rename Software Files — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Rename.Software.Files.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Rename Software Files.workflow",
    "features": [
      "Select multiple files or folders",
      "Safe batch renaming with summary count",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-rename-by-folder",
    "slug": "qa-rename-by-folder",
    "name": "Rename by Parent Folder",
    "tagline": "macOS Finder Quick Action • Files & Archives",
    "shortDescription": "Prepends parent or grandparent folder names onto selected files with selectable depth level.",
    "longDescription": "Prepends parent or grandparent folder names onto selected files with selectable depth level. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Files & Archives",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Rename by Folder.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "1.55 MB",
    "iconUrl": "/software-assets/quick-actions/rename-by-folder.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/rename-by-folder.png",
        "caption": "Rename by Parent Folder — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Rename.by.Folder.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Rename by Folder.workflow",
    "features": [
      "Choose None / Parent / Grandparent depth",
      "Great for organizing catalog product images",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-renamer",
    "slug": "qa-renamer",
    "name": "Batch Sequential Renamer",
    "tagline": "macOS Finder Quick Action • Files & Archives",
    "shortDescription": "Asks for a new base name and sequentially numbers all selected Finder items safely without collisions.",
    "longDescription": "Asks for a new base name and sequentially numbers all selected Finder items safely without collisions. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Files & Archives",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Renamer.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "353 KB",
    "iconUrl": "/software-assets/quick-actions/renamer.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/renamer.png",
        "caption": "Batch Sequential Renamer — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Renamer.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Renamer.workflow",
    "features": [
      "Smart collision-free numbering",
      "Prompts once for base filename",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-resize-image-data",
    "slug": "qa-resize-image-data",
    "name": "Resize Image (Width + Max KB)",
    "tagline": "macOS Finder Quick Action • Image Processing",
    "shortDescription": "Resizes images to a target pixel width while keeping file size strictly under your KB target.",
    "longDescription": "Resizes images to a target pixel width while keeping file size strictly under your KB target. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Image Processing",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Resize Image Data.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "2.31 MB",
    "iconUrl": "/software-assets/quick-actions/resize-image-data.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/resize-image-data.png",
        "caption": "Resize Image (Width + Max KB) — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Resize.Image.Data.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Resize Image Data.workflow",
    "features": [
      "Default 800px width & 300 KB cap (customizable)",
      "Ideal for web uploads & e-commerce listings",
      "Accepted Finder input: public.image",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-resize-image-folder",
    "slug": "qa-resize-image-folder",
    "name": "Resize Image Folder",
    "tagline": "macOS Finder Quick Action • Image Processing",
    "shortDescription": "Applies width and maximum KB compression targets recursively across selected image folders.",
    "longDescription": "Applies width and maximum KB compression targets recursively across selected image folders. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Image Processing",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Resize Image Folder.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "2.31 MB",
    "iconUrl": "/software-assets/quick-actions/resize-image-folder.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/resize-image-folder.png",
        "caption": "Resize Image Folder — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Resize.Image.Folder.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Resize Image Folder.workflow",
    "features": [
      "Prompts for target width (px) & max KB",
      "Batch optimizes entire product folders",
      "Accepted Finder input: public.image",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-resize-image",
    "slug": "qa-resize-image",
    "name": "Quick Resize Image Presets",
    "tagline": "macOS Finder Quick Action • Image Processing",
    "shortDescription": "One-click preset list (400, 600, 800, 1000, 2000 px) to resize selected Finder images fast.",
    "longDescription": "One-click preset list (400, 600, 800, 1000, 2000 px) to resize selected Finder images fast. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Image Processing",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Resize Image.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "2.14 MB",
    "iconUrl": "/software-assets/quick-actions/resize-image.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/resize-image.png",
        "caption": "Quick Resize Image Presets — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Resize.Image.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Resize Image.workflow",
    "features": [
      "No typing needed — pick from presets",
      "Instant macOS image scaling",
      "Accepted Finder input: public.image",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-resize-jpg",
    "slug": "qa-resize-jpg",
    "name": "Resize JPG (1500px / 150KB)",
    "tagline": "macOS Finder Quick Action • Image Processing",
    "shortDescription": "Pre-tuned JPG optimizer defaulting to 1500px width and 150 KB max size for crisp web catalogs.",
    "longDescription": "Pre-tuned JPG optimizer defaulting to 1500px width and 150 KB max size for crisp web catalogs. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Image Processing",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Resize JPG.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "511 KB",
    "iconUrl": "/software-assets/quick-actions/resize-jpg.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/resize-jpg.png",
        "caption": "Resize JPG (1500px / 150KB) — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Resize.JPG.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Resize JPG.workflow",
    "features": [
      "Optimized for fast loading web banners/cards",
      "Customizable width & target KB dialogs",
      "Accepted Finder input: public.image",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-scene-cut",
    "slug": "qa-scene-cut",
    "name": "Scene Cut Detector",
    "tagline": "macOS Finder Quick Action • Video & Audio",
    "shortDescription": "Scans movie files via FFmpeg scene threshold analysis to split or detect visual scene cuts.",
    "longDescription": "Scans movie files via FFmpeg scene threshold analysis to split or detect visual scene cuts. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Video & Audio",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Scene Cut.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "58 KB",
    "iconUrl": "/software-assets/quick-actions/scene-cut.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/scene-cut.png",
        "caption": "Scene Cut Detector — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Scene.Cut.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Scene Cut.workflow",
    "features": [
      "Auto-detects Intel & Apple Silicon FFmpeg",
      "Fast scene transition detection",
      "Accepted Finder input: public.movie",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-short-mages",
    "slug": "qa-short-mages",
    "name": "Sort Images (Short / Dimensions)",
    "tagline": "macOS Finder Quick Action • Image Processing",
    "shortDescription": "Scans folders of images and sorts them cleanly into aspect/orientation subfolders automatically.",
    "longDescription": "Scans folders of images and sorts them cleanly into aspect/orientation subfolders automatically. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Image Processing",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Short mages.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "247 KB",
    "iconUrl": "/software-assets/quick-actions/short-mages.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/short-mages.png",
        "caption": "Sort Images (Short / Dimensions) — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Short.mages.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Short mages.workflow",
    "features": [
      "Processes selected directories recursively",
      "Clean portrait/landscape/square separation",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-sort-orientation",
    "slug": "qa-sort-orientation",
    "name": "Sort by Orientation",
    "tagline": "macOS Finder Quick Action • Image Processing",
    "shortDescription": "Reads pixelWidth × pixelHeight via macOS sips and sorts images into portrait, landscape & square folders.",
    "longDescription": "Reads pixelWidth × pixelHeight via macOS sips and sorts images into portrait, landscape & square folders. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Image Processing",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Sort Orientation.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "2.28 MB",
    "iconUrl": "/software-assets/quick-actions/sort-orientation.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/sort-orientation.png",
        "caption": "Sort by Orientation — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Sort.Orientation.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Sort Orientation.workflow",
    "features": [
      "Zero external dependencies (uses macOS sips)",
      "Ideal for sorting mixed wedding/print photo dumps",
      "Accepted Finder input: public.image",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-sort-by-original-date",
    "slug": "qa-sort-by-original-date",
    "name": "Sort by Modification Date",
    "tagline": "macOS Finder Quick Action • Files & Archives",
    "shortDescription": "High-speed zsh Finder action sorting selected files into Year / Month / File Category subfolders.",
    "longDescription": "High-speed zsh Finder action sorting selected files into Year / Month / File Category subfolders. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Files & Archives",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Sort by Original Date.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "1.89 MB",
    "iconUrl": "/software-assets/quick-actions/sort-by-original-date.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/sort-by-original-date.png",
        "caption": "Sort by Modification Date — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Sort.by.Original.Date.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Sort by Original Date.workflow",
    "features": [
      "Skips existing filenames safely (zero overwrite)",
      "Uses native macOS stat & date commands",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-thumbaudio",
    "slug": "qa-thumbaudio",
    "name": "ThumbAudio Converter",
    "tagline": "macOS Finder Quick Action • Video & Audio",
    "shortDescription": "Converts selected video clips into audio with embedded album metadata and cover thumbnail.",
    "longDescription": "Converts selected video clips into audio with embedded album metadata and cover thumbnail. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Video & Audio",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "ThumbAudio.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "2.02 MB",
    "iconUrl": "/software-assets/quick-actions/thumbaudio.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/thumbaudio.png",
        "caption": "ThumbAudio Converter — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/ThumbAudio.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/ThumbAudio.workflow",
    "features": [
      "Auto-detects Homebrew tools",
      "Preserves artwork thumbnail inside audio file",
      "Accepted Finder input: public.movie",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-toolx-compress",
    "slug": "qa-toolx-compress",
    "name": "Toolx Smart Compress",
    "tagline": "macOS Finder Quick Action • Files & Archives",
    "shortDescription": "Fast multi-format archive compressor powered by Homebrew CLI archiving tools right in Finder.",
    "longDescription": "Fast multi-format archive compressor powered by Homebrew CLI archiving tools right in Finder. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Files & Archives",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Toolx Compress.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "2.40 MB",
    "iconUrl": "/software-assets/quick-actions/toolx-compress.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/toolx-compress.png",
        "caption": "Toolx Smart Compress — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Toolx.Compress.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Toolx Compress.workflow",
    "features": [
      "Auto-detects Homebrew & CLI archivers",
      "Clean progress notifications",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-toolx-extract",
    "slug": "qa-toolx-extract",
    "name": "Toolx Universal Extract",
    "tagline": "macOS Finder Quick Action • Files & Archives",
    "shortDescription": "Extracts ZIP, RAR, 7z, TAR & exotic archives right in Finder via unar (auto-installs via Homebrew if missing).",
    "longDescription": "Extracts ZIP, RAR, 7z, TAR & exotic archives right in Finder via unar (auto-installs via Homebrew if missing). Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Files & Archives",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Toolx Extract.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "2.30 MB",
    "iconUrl": "/software-assets/quick-actions/toolx-extract.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/toolx-extract.png",
        "caption": "Toolx Universal Extract — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Toolx.Extract.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Toolx Extract.workflow",
    "features": [
      "Powered by The Unarchiver CLI (unar)",
      "Handles password/UTF-8 archives cleanly",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-uninstall-with-removeit2",
    "slug": "qa-uninstall-with-removeit2",
    "name": "Uninstall with RemoveIt2",
    "tagline": "macOS Finder Quick Action • Numbers & Productivity",
    "shortDescription": "Right-click any macOS .app in Finder to send it directly to Remove-It2 for clean complete uninstallation.",
    "longDescription": "Right-click any macOS .app in Finder to send it directly to Remove-It2 for clean complete uninstallation. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Numbers & Productivity",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "Uninstall with RemoveIt2.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "11 KB",
    "iconUrl": "/software-assets/quick-actions/uninstall-with-removeit2.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/uninstall-with-removeit2.png",
        "caption": "Uninstall with RemoveIt2 — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Uninstall.with.RemoveIt2.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/Uninstall with RemoveIt2.workflow",
    "features": [
      "Context menu app uninstaller trigger",
      "Requires Remove-It2 installed",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-whatsapp-video",
    "slug": "qa-whatsapp-video",
    "name": "WhatsApp HD Video Optimizer",
    "tagline": "macOS Finder Quick Action • Video & Audio",
    "shortDescription": "Compresses & encodes large movie files into WhatsApp HD Video or Standard WhatsApp specs without fail.",
    "longDescription": "Compresses & encodes large movie files into WhatsApp HD Video or Standard WhatsApp specs without fail. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Video & Audio",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "WhatsApp Video.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "301 KB",
    "iconUrl": "/software-assets/quick-actions/whatsapp-video.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/whatsapp-video.png",
        "caption": "WhatsApp HD Video Optimizer — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/WhatsApp.Video.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/WhatsApp Video.workflow",
    "features": [
      "Prompts for 'WhatsApp HD Video' or 'WhatsApp Video'",
      "Uses FFmpeg for reliable mobile playback",
      "Accepted Finder input: public.movie",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  },
  {
    "id": "qa-smart-archive",
    "slug": "qa-smart-archive",
    "name": "Smart Archive",
    "tagline": "macOS Finder Quick Action • Files & Archives",
    "shortDescription": "Intelligent macOS batch archive workflow with smart progress notifications and Homebrew CLI backend.",
    "longDescription": "Intelligent macOS batch archive workflow with smart progress notifications and Homebrew CLI backend. Runs directly from the macOS Finder Right-Click → Quick Actions menu so you can process selected files without opening heavy software. Bundled as a clean .workflow Automator package.",
    "category": "Mac Quick Actions",
    "subCategory": "Files & Archives",
    "platform": "macOS Quick Action",
    "architecture": "Automator Workflow (.workflow)",
    "version": "1.0",
    "minOs": "macOS 11.0 or later",
    "fileName": "🗳️Smart Archive.workflow.zip",
    "fileFormat": "WORKFLOW ZIP",
    "fileSizeText": "268 KB",
    "iconUrl": "/software-assets/quick-actions/smart-archive.png",
    "screenshots": [
      {
        "url": "/software-assets/quick-actions/smart-archive.png",
        "caption": "Smart Archive — macOS Automator Workflow & Script Preview"
      }
    ],
    "downloadUrl": "https://github.com/Pixartware/PrintShop-Pro/releases/download/software-v1.0.0/Smart.Archive.workflow.zip",
    "localDownloadUrl": "/api/software/download/qa/🗳️Smart Archive.workflow",
    "features": [
      "Auto-detects macOS Intel/Apple Silicon Homebrew",
      "Great for archiving large print client folders",
      "Accepted Finder input: public.item",
      "Runs natively via Finder Context Menu → Quick Actions"
    ],
    "requirements": [
      "macOS 11.0 or later",
      "Built-in macOS Automator / Finder Quick Actions"
    ],
    "howToInstall": [
      "Download the .workflow.zip package and double-click to unzip it in Finder.",
      "Double-click the extracted .workflow file — macOS will offer to install it as a Finder Quick Action (or move it to ~/Library/Services/).",
      "Right-click any matching file(s) in Finder → Quick Actions → choose this tool to run instantly."
    ],
    "developer": "Akshar PrintShop Pro Automation"
  }
];

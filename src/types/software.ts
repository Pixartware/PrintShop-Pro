export type SoftwareCategory = 'Mac Apps' | 'Windows Apps' | 'Mac Quick Actions';

export type SoftwareSubCategory =
  | 'Business & Billing'
  | 'Design & Print'
  | 'E-Commerce & Labels'
  | 'AI & Automation'
  | 'Social Media & Web'
  | 'Image Utilities'
  | 'Video & Audio'
  | 'Image Processing'
  | 'PDF & Documents'
  | 'Files & Archives'
  | 'Numbers & Productivity';

export interface SoftwareScreenshot {
  url: string;
  caption: string;
}

export interface SoftwareItem {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  category: SoftwareCategory;
  subCategory: SoftwareSubCategory;
  platform: 'macOS' | 'Windows' | 'macOS Quick Action';
  architecture: string;
  version: string;
  bundleId?: string;
  minOs: string;
  fileName: string;
  fileFormat: string;
  fileSizeText: string;
  iconUrl: string;
  screenshots: SoftwareScreenshot[];
  downloadUrl: string;
  localDownloadUrl?: string;
  crossPlatformSlug?: string;
  crossPlatformLabel?: string;
  features: string[];
  requirements: string[];
  howToInstall: string[];
  developer: string;
  featured?: boolean;
}

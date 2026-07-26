export interface SiteSetting {
  id: number;
  atelierName: string;
  tagline: string;
  description: string;
  address: string;
  email: string;
  phone: string;
  instagramUrl: string;
  bookingUrl: string;
  updatedAt?: string;
}

export interface HeroSlide {
  id?: number;
  eyebrow: string;
  title: string;
  body: string;
  imageUrl: string;
  ctaLabel: string;
  ctaUrl: string;
  sortOrder: number;
  active: boolean;
}

export interface AtelierService {
  id?: number;
  name: string;
  description: string;
  priceLabel: string;
  sortOrder: number;
  active: boolean;
}

export interface GalleryGroup {
  id?: number;
  title: string;
  description: string;
  sortOrder: number;
  active: boolean;
}

export interface GalleryImage {
  id?: number;
  title: string;
  altText: string;
  imageUrl: string;
  sortOrder: number;
  featured: boolean;
  active: boolean;
  group?: GalleryGroup | null;
  createdAt?: string;
}

export interface Inquiry {
  id?: number;
  name: string;
  email: string;
  phone?: string;
  message: string;
  status?: string;
  createdAt?: string;
}

export interface HomeResponse {
  settings: SiteSetting;
  slides: HeroSlide[];
  services: AtelierService[];
  galleryGroups: GalleryGroup[];
  gallery: GalleryImage[];
}

export interface UploadResponse {
  fileName: string;
  url: string;
}

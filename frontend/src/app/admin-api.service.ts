import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { AtelierService, GalleryGroup, GalleryImage, HeroSlide, Inquiry, SiteSetting, UploadResponse } from './models';

@Injectable({ providedIn: 'root' })
export class AdminApiService {
  constructor(
    private readonly http: HttpClient,
    private readonly auth: AuthService
  ) {}

  getSettings() {
    return this.http.get<SiteSetting>('/api/admin/settings', { headers: this.auth.headers() });
  }

  updateSettings(settings: SiteSetting) {
    return this.http.put<SiteSetting>('/api/admin/settings', settings, { headers: this.auth.headers() });
  }

  getSlides() {
    return this.http.get<HeroSlide[]>('/api/admin/slides', { headers: this.auth.headers() });
  }

  saveSlide(slide: HeroSlide) {
    return slide.id
      ? this.http.put<HeroSlide>(`/api/admin/slides/${slide.id}`, slide, { headers: this.auth.headers() })
      : this.http.post<HeroSlide>('/api/admin/slides', slide, { headers: this.auth.headers() });
  }

  deleteSlide(id: number) {
    return this.http.delete<void>(`/api/admin/slides/${id}`, { headers: this.auth.headers() });
  }

  getServices() {
    return this.http.get<AtelierService[]>('/api/admin/services', { headers: this.auth.headers() });
  }

  saveService(service: AtelierService) {
    return service.id
      ? this.http.put<AtelierService>(`/api/admin/services/${service.id}`, service, { headers: this.auth.headers() })
      : this.http.post<AtelierService>('/api/admin/services', service, { headers: this.auth.headers() });
  }

  deleteService(id: number) {
    return this.http.delete<void>(`/api/admin/services/${id}`, { headers: this.auth.headers() });
  }

  getGalleryGroups() {
    return this.http.get<GalleryGroup[]>('/api/admin/gallery-groups', { headers: this.auth.headers() });
  }

  saveGalleryGroup(group: GalleryGroup) {
    return group.id
      ? this.http.put<GalleryGroup>(`/api/admin/gallery-groups/${group.id}`, group, { headers: this.auth.headers() })
      : this.http.post<GalleryGroup>('/api/admin/gallery-groups', group, { headers: this.auth.headers() });
  }

  deleteGalleryGroup(id: number) {
    return this.http.delete<void>(`/api/admin/gallery-groups/${id}`, { headers: this.auth.headers() });
  }

  getGallery() {
    return this.http.get<GalleryImage[]>('/api/admin/gallery', { headers: this.auth.headers() });
  }

  saveGalleryImage(image: GalleryImage) {
    return image.id
      ? this.http.put<GalleryImage>(`/api/admin/gallery/${image.id}`, image, { headers: this.auth.headers() })
      : this.http.post<GalleryImage>('/api/admin/gallery', image, { headers: this.auth.headers() });
  }

  deleteGalleryImage(id: number) {
    return this.http.delete<void>(`/api/admin/gallery/${id}`, { headers: this.auth.headers() });
  }

  uploadImage(file: File) {
    const form = new FormData();
    form.append('file', file);
    return this.http.post<UploadResponse>('/api/admin/uploads/images', form, { headers: this.auth.headers() });
  }

  getInquiries() {
    return this.http.get<Inquiry[]>('/api/admin/inquiries', { headers: this.auth.headers() });
  }

  updateInquiryStatus(id: number, status: string) {
    return this.http.patch<Inquiry>(`/api/admin/inquiries/${id}/status`, { status }, { headers: this.auth.headers() });
  }
}

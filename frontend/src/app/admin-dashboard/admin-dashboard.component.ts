import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AdminApiService } from '../admin-api.service';
import { AuthService } from '../auth.service';
import { GalleryGroupViewerComponent, GallerySection } from '../gallery-group-viewer/gallery-group-viewer.component';
import { AtelierService, GalleryGroup, GalleryImage, HeroSlide, Inquiry, SiteSetting } from '../models';

type AdminTab = 'settings' | 'slides' | 'services' | 'gallery' | 'inquiries';

type AdminToast = {
  id: number;
  message: string;
};

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, GalleryGroupViewerComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss'
})
export class AdminDashboardComponent implements OnDestroy, OnInit {
  loggedIn = false;
  loginError = false;
  activeTab: AdminTab = 'settings';
  activeSlide = 0;
  selectedGalleryGroupId: number | null = null;
  statusToasts: AdminToast[] = [];
  credentials = { username: '', password: '' };

  settings?: SiteSetting;
  slides: HeroSlide[] = [];
  services: AtelierService[] = [];
  galleryGroups: GalleryGroup[] = [];
  gallery: GalleryImage[] = [];
  inquiries: Inquiry[] = [];

  newSlide = this.emptySlide();
  newService = this.emptyService();
  newGroup = this.emptyGroup();
  showNewSlide = false;
  showNewService = false;
  showNewGroup = false;
  readonly maxImageUploadBytes = 20 * 1024 * 1024;
  readonly toastDurationMs = 3400;
  private nextToastId = 0;
  private flashTimer?: ReturnType<typeof setTimeout>;

  readonly tabs: { id: AdminTab; label: string }[] = [
    { id: 'settings', label: 'Impostazioni' },
    { id: 'slides', label: 'Hero' },
    { id: 'services', label: 'Servizi' },
    { id: 'gallery', label: 'Galleria' },
    { id: 'inquiries', label: 'Richieste' }
  ];

  get activeLabel(): string {
    return this.tabs.find((tab) => tab.id === this.activeTab)?.label ?? 'Dashboard';
  }

  constructor(
    private readonly api: AdminApiService,
    private readonly auth: AuthService
  ) {}

  ngOnInit(): void {
    this.loggedIn = this.auth.isLoggedIn();
    if (this.loggedIn) {
      this.loadAll();
    }
  }

  ngOnDestroy(): void {
    if (this.flashTimer) {
      clearTimeout(this.flashTimer);
    }
  }

  login(): void {
    this.loginError = false;
    this.auth.login(this.credentials.username, this.credentials.password).subscribe((ok) => {
      this.loggedIn = ok;
      this.loginError = !ok;
      if (ok) {
        this.loadAll();
      }
    });
  }

  logout(): void {
    this.auth.logout();
    this.loggedIn = false;
  }

  loadAll(): void {
    this.api.getSettings().subscribe((settings) => this.settings = settings);
    this.api.getSlides().subscribe((slides) => {
      this.slides = slides;
      this.activeSlide = 0;
    });
    this.api.getServices().subscribe((services) => this.services = services);
    this.api.getGalleryGroups().subscribe((groups) => {
      this.galleryGroups = groups;
      this.newGroup = this.emptyGroup();
    });
    this.api.getGallery().subscribe((gallery) => this.gallery = gallery);
    this.api.getInquiries().subscribe((inquiries) => this.inquiries = inquiries);
  }

  saveSettings(): void {
    if (!this.settings) {
      return;
    }

    this.api.updateSettings(this.settings).subscribe((settings) => {
      this.settings = settings;
      this.flash('Impostazioni salvate.');
    });
  }

  addSlide(): void {
    this.api.saveSlide(this.newSlide).subscribe((slide) => {
      this.slides = [...this.slides, slide].sort((a, b) => a.sortOrder - b.sortOrder);
      this.newSlide = this.emptySlide();
      this.showNewSlide = false;
      this.flash('Slide aggiunta.');
    });
  }

  saveSlide(slide: HeroSlide): void {
    this.api.saveSlide(slide).subscribe((saved) => {
      Object.assign(slide, saved);
      this.flash('Slide salvata.');
    });
  }

  deleteSlide(slide: HeroSlide): void {
    if (!slide.id) {
      return;
    }
    this.api.deleteSlide(slide.id).subscribe(() => {
      this.slides = this.slides.filter((item) => item.id !== slide.id);
      this.activeSlide = Math.min(this.activeSlide, Math.max(this.slides.length - 1, 0));
      this.flash('Slide eliminata.');
    });
  }

  addService(): void {
    this.api.saveService(this.newService).subscribe((service) => {
      this.services = [...this.services, service].sort((a, b) => a.sortOrder - b.sortOrder);
      this.newService = this.emptyService();
      this.showNewService = false;
      this.flash('Servizio aggiunto.');
    });
  }

  saveService(service: AtelierService): void {
    this.api.saveService(service).subscribe((saved) => {
      Object.assign(service, saved);
      this.flash('Servizio salvato.');
    });
  }

  deleteService(service: AtelierService): void {
    if (!service.id) {
      return;
    }
    this.api.deleteService(service.id).subscribe(() => {
      this.services = this.services.filter((item) => item.id !== service.id);
      this.flash('Servizio eliminato.');
    });
  }

  addGroup(): void {
    this.api.saveGalleryGroup(this.newGroup).subscribe((group) => {
      this.galleryGroups = [...this.galleryGroups, group].sort((a, b) => a.sortOrder - b.sortOrder);
      this.newGroup = this.emptyGroup();
      this.showNewGroup = false;
      this.openGalleryGroup(group);
      this.flash('Gruppo galleria aggiunto.');
    });
  }

  saveGroup(group: GalleryGroup): void {
    this.api.saveGalleryGroup(group).subscribe((saved) => {
      Object.assign(group, saved);
      this.flash('Gruppo galleria salvato.');
    });
  }

  deleteGroup(group: GalleryGroup): void {
    if (!group.id) {
      return;
    }
    this.api.deleteGalleryGroup(group.id).subscribe(() => {
      this.galleryGroups = this.galleryGroups.filter((item) => item.id !== group.id);
      this.gallery = this.gallery.filter((image) => image.group?.id !== group.id);
      if (this.selectedGalleryGroupId === group.id) {
        this.selectedGalleryGroupId = null;
      }
      this.flash('Gruppo galleria eliminato.');
    }, () => this.flash('Eliminazione gruppo non riuscita.'));
  }

  uploadNewGalleryImage(event: Event): void {
    const group = this.selectedGalleryGroup;
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!group || !this.canUploadImage(file, input)) {
      return;
    }

    this.api.uploadImage(file).subscribe((upload) => {
      const title = file.name.replace(/\.[^.]+$/, '');
      const sortOrder = this.imagesForGroup(group)
        .reduce((highest, image) => Math.max(highest, image.sortOrder), 0) + 1;
      const image: GalleryImage = {
        title,
        altText: `${group.title} - ${title}`,
        imageUrl: upload.url,
        sortOrder,
        featured: false,
        active: true,
        group
      };

      this.api.saveGalleryImage(image).subscribe((saved) => {
        this.gallery = [...this.gallery, saved].sort((a, b) => a.sortOrder - b.sortOrder);
        input.value = '';
        this.flash('Immagine aggiunta.');
      }, () => this.flash('Immagine caricata, ma non salvata.'));
    }, () => {
      input.value = '';
      this.flash('Upload non riuscito. Usa un file immagine fino a 20 MB.');
    });
  }

  saveImage(image: GalleryImage): void {
    this.api.saveGalleryImage(image).subscribe((saved) => {
      Object.assign(image, saved);
      this.flash('Immagine salvata.');
    });
  }

  deleteImage(image: GalleryImage): void {
    if (!image.id) {
      return;
    }
    this.api.deleteGalleryImage(image.id).subscribe(() => {
      this.gallery = this.gallery.filter((item) => item.id !== image.id);
      this.flash('Immagine eliminata.');
    });
  }

  uploadSlideImage(event: Event, slide: HeroSlide = this.newSlide): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!this.canUploadImage(file, input)) {
      return;
    }

    this.api.uploadImage(file).subscribe((upload) => {
      slide.imageUrl = upload.url;
      if (!slide.title) {
        slide.title = file.name.replace(/\.[^.]+$/, '');
      }
      input.value = '';
      this.flash('Upload hero completato.');
    }, () => this.flash('Upload non riuscito. Usa un file immagine fino a 20 MB.'));
  }

  groupId(image: GalleryImage): number | null {
    return image.group?.id ?? null;
  }

  setImageGroup(image: GalleryImage, groupId: string | number | null): void {
    const numericId = Number(groupId);
    image.group = Number.isFinite(numericId)
      ? this.galleryGroups.find((group) => group.id === numericId) ?? null
      : null;
  }

  get selectedGalleryGroup(): GalleryGroup | null {
    if (this.selectedGalleryGroupId === null) {
      return null;
    }

    return this.galleryGroups.find((group) => group.id === this.selectedGalleryGroupId) ?? null;
  }

  openGalleryGroup(group: GalleryGroup): void {
    if (!group.id) {
      return;
    }

    this.selectedGalleryGroupId = group.id;
  }

  closeGalleryGroup(): void {
    this.selectedGalleryGroupId = null;
  }

  get selectedSlide(): HeroSlide | null {
    if (!this.slides.length) {
      return null;
    }

    return this.slides[this.slideIndex];
  }

  get selectedGallerySection(): GallerySection | null {
    const group = this.selectedGalleryGroup;
    if (!group) {
      return null;
    }

    return {
      group,
      images: this.imagesForGroup(group)
    };
  }

  get heroPreviewSlide(): HeroSlide {
    return this.selectedSlide ?? this.newSlide;
  }

  get slideIndex(): number {
    if (!this.slides.length) {
      return 0;
    }

    return ((this.activeSlide % this.slides.length) + this.slides.length) % this.slides.length;
  }

  selectSlide(index: number): void {
    this.activeSlide = index;
  }

  slidePreviewImage(slide: HeroSlide): string {
    return slide.imageUrl || 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1400&q=80';
  }

  galleryPreviewImage(image: GalleryImage): string {
    return image.imageUrl || 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80';
  }

  groupPreviewImage(group: GalleryGroup): string {
    return this.gallery.find((image) => image.group?.id === group.id)?.imageUrl
      ?? this.gallery[0]?.imageUrl
      ?? 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80';
  }

  groupImageCount(group: GalleryGroup): number {
    return this.gallery.filter((image) => image.group?.id === group.id).length;
  }

  imagesForGroup(group: GalleryGroup): GalleryImage[] {
    return this.gallery.filter((image) => image.group?.id === group.id);
  }

  groupName(image: GalleryImage): string {
    return image.group?.title ?? 'Senza gruppo';
  }

  updateInquiry(inquiry: Inquiry, status: string): void {
    if (!inquiry.id) {
      return;
    }
    this.api.updateInquiryStatus(inquiry.id, status).subscribe((saved) => {
      Object.assign(inquiry, saved);
      this.flash('Richiesta aggiornata.');
    });
  }

  trackToast(_index: number, toast: AdminToast): number {
    return toast.id;
  }

  private flash(message: string): void {
    if (this.flashTimer) {
      clearTimeout(this.flashTimer);
    }

    this.statusToasts = [{ id: ++this.nextToastId, message }];
    this.flashTimer = setTimeout(() => {
      this.statusToasts = [];
      this.flashTimer = undefined;
    }, this.toastDurationMs);
  }

  private canUploadImage(file: File | undefined, input: HTMLInputElement): file is File {
    if (!file) {
      return false;
    }

    if (file.size > this.maxImageUploadBytes) {
      input.value = '';
      this.flash('Immagine troppo grande: massimo 20 MB.');
      return false;
    }

    if (!file.type.startsWith('image/')) {
      input.value = '';
      this.flash('Formato non valido: scegli un file immagine.');
      return false;
    }

    return true;
  }

  private emptySlide(): HeroSlide {
    return {
      eyebrow: '',
      title: '',
      body: '',
      imageUrl: '',
      ctaLabel: 'Prenota',
      ctaUrl: '#contact',
      sortOrder: this.slides.length + 1,
      active: true
    };
  }

  private emptyService(): AtelierService {
    return {
      name: '',
      description: '',
      priceLabel: '',
      sortOrder: this.services.length + 1,
      active: true
    };
  }

  private emptyGroup(): GalleryGroup {
    return {
      title: '',
      description: '',
      sortOrder: this.galleryGroups.length + 1,
      active: true
    };
  }

}

import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { demoHome } from '../demo-content';
import { GalleryGroupViewerComponent, GallerySection } from '../gallery-group-viewer/gallery-group-viewer.component';
import { GalleryGroup, GalleryImage, HeroSlide, HomeResponse, Inquiry } from '../models';
import { PublicApiService } from '../public-api.service';

@Component({
  selector: 'app-public-site',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, GalleryGroupViewerComponent],
  templateUrl: './public-site.component.html',
  styleUrl: './public-site.component.scss'
})
export class PublicSiteComponent implements OnInit, OnDestroy {
  home: HomeResponse = demoHome;
  activeSlide = 0;
  activeGalleryGroup = 0;
  openedGalleryGroup: number | null = null;
  pointerX = 0;
  pointerY = 0;
  formStatus: 'idle' | 'sending' | 'sent' | 'error' = 'idle';
  inquiry: Inquiry = this.emptyInquiry();
  readonly methodSteps = [
    {
      number: '01',
      title: 'Misura',
      body: 'Spalle, vita, postura e uso reale del capo vengono letti prima del taglio.'
    },
    {
      number: '02',
      title: 'Cartamodello',
      body: 'La linea nasce su carta: proporzioni pulite, margini precisi, niente eccessi.'
    },
    {
      number: '03',
      title: 'Prova',
      body: 'Ogni modifica viene fissata sul corpo, poi rifinita con cuciture discrete.'
    }
  ];
  readonly tapeTicks = Array.from({ length: 18 });
  private timer?: ReturnType<typeof setInterval>;

  constructor(private readonly api: PublicApiService) {}

  ngOnInit(): void {
    this.api.getHome().subscribe((home) => {
      this.home = home;
      this.activeSlide = 0;
    });

    this.timer = setInterval(() => this.nextSlide(), 6500);
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  get staticHero(): HeroSlide {
    return this.heroSlides[0];
  }

  get heroSlides(): HeroSlide[] {
    return this.home.slides.length ? this.home.slides : demoHome.slides;
  }

  get heroTitleWords(): string[] {
    return this.staticHero.title.split(' ');
  }

  get gallerySections(): GallerySection[] {
    if (!this.home.galleryGroups?.length) {
      return [{
        group: {
          title: 'Portfolio sartoriale',
          description: 'Prove, tessuti e capi finiti organizzati dal pannello admin.',
          sortOrder: 1,
          active: true
        },
        images: this.home.gallery
      }];
    }

    return this.home.galleryGroups.map((group) => ({
      group,
      images: this.imagesForGroup(group)
    }));
  }

  galleryCover(section: GallerySection, index: number): GalleryImage {
    return section.images[0] ?? {
      title: section.group.title,
      altText: section.group.title,
      imageUrl: this.heroSlides[index % this.heroSlides.length].imageUrl,
      sortOrder: index + 1,
      featured: false,
      active: true,
      group: section.group
    };
  }

  galleryCount(section: GallerySection): string {
    return section.images.length === 1 ? '1 immagine' : `${section.images.length} immagini`;
  }

  imagesForGroup(group: GalleryGroup): GalleryImage[] {
    if (!group.id) {
      return this.home.gallery;
    }

    return this.home.gallery.filter((image) => image.group?.id === group.id);
  }

  get galleryViewerSection(): GallerySection | null {
    if (this.openedGalleryGroup === null) {
      return null;
    }

    return this.gallerySections[this.normalizedGalleryIndex(this.openedGalleryGroup)] ?? null;
  }

  get galleryGroupIndex(): number {
    const sectionCount = this.gallerySections.length;
    if (!sectionCount) {
      return 0;
    }

    return ((this.activeGalleryGroup % sectionCount) + sectionCount) % sectionCount;
  }

  openGalleryGroup(index: number): void {
    this.activeGalleryGroup = index;
    this.openedGalleryGroup = index;
  }

  closeGalleryViewer(): void {
    this.openedGalleryGroup = null;
  }

  private normalizedGalleryIndex(index: number): number {
    const sectionCount = this.gallerySections.length;
    if (!sectionCount) {
      return 0;
    }

    return ((index % sectionCount) + sectionCount) % sectionCount;
  }

  trackPointer(event: MouseEvent): void {
    const bounds = (event.currentTarget as HTMLElement).getBoundingClientRect();
    this.pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 28;
    this.pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 28;
  }

  resetPointer(): void {
    this.pointerX = 0;
    this.pointerY = 0;
  }

  nextSlide(): void {
    if (!this.heroSlides.length) {
      return;
    }
    this.activeSlide = (this.activeSlide + 1) % this.heroSlides.length;
  }

  previousSlide(): void {
    if (!this.heroSlides.length) {
      return;
    }
    this.activeSlide = (this.activeSlide - 1 + this.heroSlides.length) % this.heroSlides.length;
  }

  selectSlide(index: number): void {
    if (!this.heroSlides.length) {
      return;
    }
    this.activeSlide = ((index % this.heroSlides.length) + this.heroSlides.length) % this.heroSlides.length;
  }

  submitInquiry(): void {
    this.formStatus = 'sending';
    this.api.sendInquiry(this.inquiry).subscribe({
      next: () => {
        this.formStatus = 'sent';
        this.inquiry = this.emptyInquiry();
      },
      error: () => {
        this.formStatus = 'error';
      }
    });
  }

  private emptyInquiry(): Inquiry {
    return {
      name: '',
      email: '',
      phone: '',
      message: ''
    };
  }
}

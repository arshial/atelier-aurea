import { CommonModule } from '@angular/common';
import { Component, EventEmitter, HostListener, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { GalleryGroup, GalleryImage } from '../models';

export interface GallerySection {
  group: GalleryGroup;
  images: GalleryImage[];
}

@Component({
  selector: 'app-gallery-group-viewer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery-group-viewer.component.html',
  styleUrl: './gallery-group-viewer.component.scss'
})
export class GalleryGroupViewerComponent implements OnChanges {
  @Input({ required: true }) section!: GallerySection;
  @Input() adminMode = false;
  @Output() closed = new EventEmitter<void>();
  @Output() imageFileSelected = new EventEmitter<Event>();
  @Output() deleteImageRequested = new EventEmitter<GalleryImage>();
  @Output() deleteGroupRequested = new EventEmitter<GalleryGroup>();

  activeImageIndex = 0;

  ngOnChanges(changes: SimpleChanges): void {
    const sectionChange = changes['section'];
    if (sectionChange && this.sectionKey(sectionChange.currentValue) !== this.sectionKey(sectionChange.previousValue)) {
      this.activeImageIndex = 0;
    }
  }

  get activeImage(): GalleryImage | null {
    return this.section.images[this.imageIndex] ?? this.section.images[0] ?? null;
  }

  get hasImages(): boolean {
    return this.section.images.length > 0;
  }

  get imageIndex(): number {
    const imageCount = this.section.images.length;
    if (!imageCount) {
      return 0;
    }

    return ((this.activeImageIndex % imageCount) + imageCount) % imageCount;
  }

  selectImage(index: number): void {
    this.activeImageIndex = index;
  }

  nextImage(): void {
    this.activeImageIndex = this.imageIndex + 1;
  }

  previousImage(): void {
    this.activeImageIndex = this.imageIndex - 1;
  }

  close(): void {
    this.closed.emit();
  }

  selectImageFile(event: Event): void {
    this.imageFileSelected.emit(event);
  }

  deleteActiveImage(): void {
    const image = this.activeImage;
    if (!image) {
      return;
    }

    this.deleteImageRequested.emit(image);
  }

  deleteGroup(): void {
    this.deleteGroupRequested.emit(this.section.group);
  }

  @HostListener('document:keydown.escape')
  closeOnEscape(): void {
    this.close();
  }

  private sectionKey(section?: GallerySection): string {
    if (!section) {
      return '';
    }

    return `${section.group.id ?? 'new'}:${section.group.title}`;
  }
}

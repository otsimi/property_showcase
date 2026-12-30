import {
  Component,
  ElementRef,
  computed,
  input,
  signal,
  viewChild
} from '@angular/core';

import {
  LucideAngularModule,
  X,
  ChevronLeft,
  ChevronRight,
  ImageOff
} from 'lucide-angular';

import {
  GalleryImage
} from '../../../core/models/gallery-image.model';

@Component({
  selector: 'app-image-lightbox',
  imports: [
    LucideAngularModule
  ],
  templateUrl: './image-lightbox.html',
  styleUrl: './image-lightbox.scss'
})
export class ImageLightbox {

  readonly X = X;
  readonly ChevronLeft = ChevronLeft;
  readonly ChevronRight = ChevronRight;
  readonly ImageOff = ImageOff;

  readonly title = input('Image Gallery');

  readonly dialog =
    viewChild.required<ElementRef<HTMLDialogElement>>(
      'lightboxDialog'
    );

  private readonly galleryState =
    signal<readonly GalleryImage[]>([]);

  readonly images =
    this.galleryState.asReadonly();

  readonly currentIndex = signal(0);

  readonly imageFailed = signal(false);

  readonly currentImage = computed<GalleryImage | undefined>(
    () => this.images()[this.currentIndex()]
  );

  readonly totalImages = computed(
    () => this.images().length
  );

  readonly hasMultipleImages = computed(
    () => this.totalImages() > 1
  );

  open(
    images: readonly GalleryImage[],
    initialIndex = 0
  ): void {

    const validImages = images.filter(
      image => image.src.trim().length > 0
    );

    if (!validImages.length) {
      return;
    }

    this.galleryState.set(validImages);

    this.currentIndex.set(
      Math.max(
        0,
        Math.min(
          initialIndex,
          validImages.length - 1
        )
      )
    );

    this.imageFailed.set(false);

    const dialog = this.dialog().nativeElement;

    if (!dialog.open) {
      dialog.showModal();
    }

  }

  close(): void {

    this.dialog().nativeElement.close();

  }

  previous(): void {

    if (!this.hasMultipleImages()) {
      return;
    }

    this.selectImage(
      (
        this.currentIndex() - 1 +
        this.totalImages()
      ) % this.totalImages()
    );

  }

  next(): void {

    if (!this.hasMultipleImages()) {
      return;
    }

    this.selectImage(
      (
        this.currentIndex() + 1
      ) % this.totalImages()
    );

  }

  selectImage(index: number): void {

    if (
      index < 0 ||
      index >= this.totalImages()
    ) {
      return;
    }

    this.imageFailed.set(false);
    this.currentIndex.set(index);

  }

  onKeydown(event: KeyboardEvent): void {

    switch (event.key) {

      case 'ArrowLeft':

        event.preventDefault();
        this.previous();
        break;

      case 'ArrowRight':

        event.preventDefault();
        this.next();
        break;

      case 'Home':

        event.preventDefault();
        this.selectImage(0);
        break;

      case 'End':

        event.preventDefault();
        this.selectImage(
          this.totalImages() - 1
        );
        break;

    }

  }

  onBackdropClick(event: MouseEvent): void {

    if (event.target === event.currentTarget) {
      this.close();
    }

  }

  onImageError(): void {

    this.imageFailed.set(true);

  }

  onDialogClose(): void {

    this.galleryState.set([]);
    this.currentIndex.set(0);
    this.imageFailed.set(false);

  }

}

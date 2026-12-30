
import {
  Component,
  computed,
  input,
  linkedSignal,
  signal
} from '@angular/core';

import {
  LucideAngularModule,
  Images,
  ChevronLeft,
  ChevronRight
} from 'lucide-angular';

import {
  ResidenceGalleryImage
} from '../../../core/models/residence-card.model';

@Component({
  selector: 'app-residence-gallery',
  imports: [LucideAngularModule],
  templateUrl: './residence-gallery.html',
  styleUrl: './residence-gallery.scss'
})
export class ResidenceGallery {

  readonly images =
    input<readonly ResidenceGalleryImage[]>([]);

  readonly residenceName = input('');

  readonly Images = Images;
  readonly ChevronLeft = ChevronLeft;
  readonly ChevronRight = ChevronRight;

  readonly activeIndex = linkedSignal(
    () => {
      this.images();
      return 0;
    }
  );

  readonly failedImages =
    signal<ReadonlySet<string>>(new Set());

  readonly activeImage = computed(
    () => this.images()[this.activeIndex()]
  );

  selectImage(index: number): void {

    if (
      index >= 0 &&
      index < this.images().length
    ) {
      this.activeIndex.set(index);
    }

  }

  nextImage(): void {

    const count = this.images().length;

    if (count === 0) {
      return;
    }

    this.activeIndex.update(
      index => (index + 1) % count
    );

  }

  previousImage(): void {

    const count = this.images().length;

    if (count === 0) {
      return;
    }

    this.activeIndex.update(
      index => (index - 1 + count) % count
    );

  }

  onImageError(src: string): void {

    this.failedImages.update(
      current => new Set([...current, src])
    );

  }

}

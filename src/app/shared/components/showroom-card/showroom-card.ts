import {
  Component,
  computed,
  input,
  linkedSignal,
  output
} from '@angular/core';

import {
  LucideAngularModule,
  Sofa,
  CookingPot,
  BedDouble,
  Bath,
  Sun,
  Building2,
  Users,
  Maximize,
ArrowUpRight,
Images
} from 'lucide-angular';

import {
  ShowroomItem
} from '../../../core/models/showroom.model';

import {
  GalleryImage
} from '../../../core/models/gallery-image.model';

import {
  SHOWROOM_CATEGORY_LABELS
} from '../../../core/constants/showroom.constants';

@Component({
  selector: 'app-showroom-card',
  imports: [
    LucideAngularModule
  ],
  templateUrl: './showroom-card.html',
  styleUrl: './showroom-card.scss'
})
export class ShowroomCard {

  readonly item = input.required<ShowroomItem>();

  readonly imageSrc = computed(
    () => this.item().image ||
      this.item().images?.[0]?.src ||
      ''
  );

  readonly imageFailed = linkedSignal(
    () => {
      this.imageSrc();
      return false;
    }
  );

  readonly categoryLabel = computed(
    () => SHOWROOM_CATEGORY_LABELS[
      this.item().category
    ]
  );

  readonly categoryIcon = computed(() => {

    switch (this.item().category) {

      case 'living-room':
        return Sofa;

      case 'kitchen':
        return CookingPot;

      case 'bedroom':
        return BedDouble;

      case 'bathroom':
        return Bath;

      case 'balcony':
        return Sun;

      case 'common-area':
        return Users;

      default:
        return Building2;

    }

  });


readonly Maximize = Maximize;
readonly ArrowUpRight = ArrowUpRight;
readonly Images = Images;

readonly galleryRequested =
  output<readonly GalleryImage[]>();

readonly galleryImages = computed<
  readonly GalleryImage[]
>(() => {

  const item = this.item();

  const images = item.images?.filter(
    image => image.src.trim().length > 0
  );

  if (images?.length) {
    return images;
  }

  if (item.image?.trim()) {

    return [
      {
        id: `${item.id}-cover`,
        src: item.image,
        alt: item.title,
        caption: item.title
      }
    ];

  }

  return [];

});

readonly virtualTourUrl = computed(() => {

  const value = this.item().virtualTourUrl;

  if (!value) {
    return null;
  }

  try {

    const url = new URL(value);

    return url.protocol === 'https:'
      ? url.href
      : null;

  } catch {

    return null;

  }

});

readonly hasGallery = computed(
  () => this.galleryImages().length > 0
);

openGallery(): void {

  if (!this.hasGallery()) {
    return;
  }

  this.galleryRequested.emit(
    this.galleryImages()
  );

}


  onImageError(): void {

    this.imageFailed.set(true);

  }

}

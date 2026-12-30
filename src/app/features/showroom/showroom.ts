import {
  Component,
  computed,
  inject,
  signal,
  viewChild
} from '@angular/core';

import {
  RouterLink
} from '@angular/router';

import {
  LucideAngularModule,
  ArrowUpRight,
  ArrowDown,
  ChevronRight,
  Images,
  DraftingCompass,
  Building2,
  RotateCcw
} from 'lucide-angular';

import {
  ShowroomCatalogue
} from '../../core/services/showroom-catalogue';

import {
  ShowroomFilter
} from '../../core/models/showroom.model';

import {
  SHOWROOM_CATEGORIES
} from '../../core/constants/showroom.constants';

import {
  ShowroomCard
} from '../../shared/components/showroom-card/showroom-card';

import {
  ImageLightbox
} from '../../shared/components/image-lightbox/image-lightbox';

import {
  GalleryImage
} from '../../core/models/gallery-image.model';

import {
  FloorPlanCatalogue
} from '../../core/services/floor-plan-catalogue';

@Component({
  selector: 'app-showroom',
  imports: [
    RouterLink,
    LucideAngularModule,
    ShowroomCard,
    ImageLightbox
  ],
  templateUrl: './showroom.html',
  styleUrl: './showroom.scss'
})
export class Showroom {

  private readonly catalogue =
    inject(ShowroomCatalogue);

  readonly ArrowUpRight = ArrowUpRight;
  readonly ArrowDown = ArrowDown;
  readonly ChevronRight = ChevronRight;
  readonly Images = Images;
  readonly DraftingCompass = DraftingCompass;
  readonly Building2 = Building2;
  readonly RotateCcw = RotateCcw;

  readonly categories = SHOWROOM_CATEGORIES;

  readonly selectedCategory =
    signal<ShowroomFilter>('all');

  readonly totalItems =
    this.catalogue.totalItems;

  readonly previewMode =
    this.catalogue.previewMode;

  readonly filteredItems = computed(
    () => this.catalogue.getItemsByCategory(
      this.selectedCategory()
    )
  );

  readonly resultCount = computed(
    () => this.filteredItems().length
  );

  readonly categoryCounts = computed(() => {

    const items = this.catalogue.items();

    const counts =
      new Map<ShowroomFilter, number>();

    counts.set('all', items.length);

    for (const item of items) {

      counts.set(
        item.category,
        (counts.get(item.category) ?? 0) + 1
      );

    }

    return counts;

  });

  readonly lightbox =
  viewChild.required(ImageLightbox);

openGallery(
  images: readonly GalleryImage[]
): void {

  this.lightbox().open(images);

}

private readonly floorPlanCatalogue =
  inject(FloorPlanCatalogue);

readonly featuredFloorPlan = computed(() => {

  const plans = this.floorPlanCatalogue.plans();

  return plans.find(
    plan => plan.bedrooms === 2 && !!plan.image
  ) ?? plans.find(
    plan => !!plan.image
  ) ?? null;

});

  selectCategory(
    category: ShowroomFilter
  ): void {

    this.selectedCategory.set(category);

  }

  resetFilters(): void {

    this.selectedCategory.set('all');

  }

}

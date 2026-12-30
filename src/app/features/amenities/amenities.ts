import {
  Component,
  computed,
  inject,
  signal
} from '@angular/core';

import {
  RouterLink,
  ActivatedRoute,
  Router
} from '@angular/router';

import {
  takeUntilDestroyed
} from '@angular/core/rxjs-interop';

import {
  LucideAngularModule,
  ChevronRight,
  LayoutGrid,
  SlidersHorizontal,
  ArrowUpRight,
  Building2,
  RotateCcw
} from 'lucide-angular';

import {
  AmenityCatalogue
} from '../../core/services/amenity-catalogue';

import {
  AmenityFilter
} from '../../core/models/amenity.model';

import {
  DEMO_IMAGES
} from '../../core/constants/demo-images.constants';

import {
  AmenityCard
} from '../../shared/components/amenity-card/amenity-card';

import {
  LifestyleExperience
} from '../../shared/components/lifestyle-experience/lifestyle-experience';

@Component({
  selector: 'app-amenities',

  imports: [
    RouterLink,
    LucideAngularModule,
    AmenityCard,
    LifestyleExperience
  ],

  templateUrl: './amenities.html',

  styleUrl: './amenities.scss'
})
export class Amenities {

  // =============================================
  // SERVICES
  // =============================================

  private readonly catalogue =
    inject(AmenityCatalogue);

    private readonly route =
  inject(ActivatedRoute);

private readonly router =
  inject(Router);

  // =============================================
  // ICONS
  // =============================================

  readonly ChevronRight = ChevronRight;

  readonly LayoutGrid = LayoutGrid;

  readonly SlidersHorizontal = SlidersHorizontal;

  readonly ArrowUpRight = ArrowUpRight;

  readonly Building2 = Building2;

  readonly RotateCcw = RotateCcw;

  // =============================================
  // PREVIEW MODE
  // =============================================

  readonly previewMode =
    this.catalogue.previewMode;

  // =============================================
  // HERO PHOTOGRAPHY
  // =============================================

  readonly heroImage = this.previewMode

    ? DEMO_IMAGES.amenities.swimmingPool

    : '/images/property/amenities-hero.webp';

  readonly heroImageFailed = signal(false);

  readonly heroImageAvailable = computed(() =>

    Boolean(this.heroImage) &&
    !this.heroImageFailed()

  );

  // =============================================
  // CATEGORY FILTERS
  // =============================================

  readonly categories =
    this.catalogue.categories;

  readonly selectedCategory =
    signal<AmenityFilter>('all');

  readonly categoryCounts =
    this.catalogue.categoryCounts;

  // =============================================
  // AMENITIES DATA
  // =============================================

  readonly totalAmenities =
    this.catalogue.totalAmenities;

  readonly filteredAmenities = computed(() =>

    this.catalogue.getAmenitiesByCategory(
      this.selectedCategory()
    )

  );

  readonly filteredCount = computed(() =>

    this.filteredAmenities().length

  );

  readonly selectedCategoryLabel = computed(() =>

    this.categories.find(
      item => item.value === this.selectedCategory()
    )?.label ?? 'All Amenities'

  );

  readonly hasActiveFilter = computed(() =>

    this.selectedCategory() !== 'all'

  );

 // =============================================
// CATEGORY SELECTION
// =============================================

selectCategory(category: AmenityFilter): void {

  void this.router.navigate([], {

    relativeTo: this.route,

    queryParams: {

      category:
        category === 'all'
          ? null
          : category

    },

    queryParamsHandling: 'merge',

    preserveFragment: true

  });

}

  // =============================================
// RESET FILTERS
// =============================================

resetFilters(): void {

  this.selectCategory('all');

}

  // =============================================
  // HERO IMAGE ERROR HANDLER
  // =============================================

  onHeroImageError(): void {

    this.heroImageFailed.set(true);

  }

  // =============================================
// QUERY PARAMETER INITIALIZATION
// =============================================

constructor() {

  this.route.queryParamMap

    .pipe(takeUntilDestroyed())

    .subscribe(params => {

      const requestedCategory =
        params.get('category');

      const matchedCategory =
        this.categories.find(
          category =>
            category.value === requestedCategory
        );

      this.selectedCategory.set(

        matchedCategory?.value ?? 'all'

      );

    });

}

}
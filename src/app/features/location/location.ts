import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  signal,
  viewChild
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
  ArrowDown,
  ArrowUpRight,
  MapPin,
  ShoppingBag,
  GraduationCap,
  HeartPulse,
  Route,
  Building2,
  LayoutGrid,
  RotateCcw
} from 'lucide-angular';

import {
  LocationCatalogue
} from '../../core/services/location-catalogue';

import {
  LocationFilter,
  LocationMapMarker,
  PointOfInterest
} from '../../core/models/location.model';

import {
  LOCATION_PAGE_CONTENT
} from '../../core/constants/location-content.constants';

import {
  DEMO_IMAGES
} from '../../core/constants/demo-images.constants';

import {
  NeighbourhoodCard
} from '../../shared/components/neighbourhood-card/neighbourhood-card';

import {
  NeighbourhoodMap
} from '../../shared/components/neighbourhood-map/neighbourhood-map';

import {
  NeighbourhoodExperience
} from '../../shared/components/neighbourhood-experience/neighbourhood-experience';

@Component({

  selector: 'app-location',

  standalone: true,

  imports: [

    RouterLink,

    LucideAngularModule,

    NeighbourhoodCard,

    NeighbourhoodMap,
    
    NeighbourhoodExperience

  ],

  templateUrl: './location.html',

  styleUrl: './location.scss',

  changeDetection:
    ChangeDetectionStrategy.OnPush

})
export class Location {

  // =============================================
  // CATALOGUE
  // =============================================

  readonly catalogue =
    inject(LocationCatalogue);

  // =============================================
  // PAGE CONTENT
  // =============================================

  readonly content =
    LOCATION_PAGE_CONTENT;

  readonly previewMode =
    this.catalogue.previewMode;

  // =============================================
  // ICONS
  // =============================================

  readonly ChevronRight = ChevronRight;

  readonly ArrowDown = ArrowDown;

  readonly ArrowUpRight = ArrowUpRight;

  readonly MapPin = MapPin;

  readonly Building2 = Building2;

  readonly LayoutGrid = LayoutGrid;

  readonly RotateCcw = RotateCcw;

  // =============================================
  // MARKETING HIGHLIGHTS
  // =============================================

  readonly connectivityHighlights = [

    {
      id: 'shopping',

      title: 'Everyday Convenience',

      description:
        'Shopping, retail and everyday essentials.',

      icon: ShoppingBag
    },

    {
      id: 'education',

      title: 'Education',

      description:
        'Learning opportunities for every stage of life.',

      icon: GraduationCap
    },

    {
      id: 'healthcare',

      title: 'Health & Wellness',

      description:
        'Healthcare and personal wellbeing services.',

      icon: HeartPulse
    },

    {
      id: 'transport',

      title: 'Connectivity',

      description:
        'Transport networks and commuting options.',

      icon: Route
    }

  ] as const;

  // =============================================
  // IMAGERY
  // =============================================

  readonly heroImage = this.previewMode

    ? DEMO_IMAGES.location.hero

    : '/images/location/location-hero.webp';

  readonly introductionImage =
    this.previewMode

      ? DEMO_IMAGES.location.neighbourhood

      : '/images/location/neighbourhood.webp';

  readonly heroImageFailed =
    signal(false);

  readonly introductionImageFailed =
    signal(false);

  readonly heroImageAvailable =
    computed(() =>

      Boolean(this.heroImage) &&

      !this.heroImageFailed()

    );
private readonly route =
  inject(ActivatedRoute);

private readonly router =
  inject(Router);

  readonly introductionImageAvailable =
    computed(() =>

      Boolean(this.introductionImage) &&

      !this.introductionImageFailed()

    );

  // =============================================
  // VIEW REFERENCES
  // =============================================

  private readonly neighbourhoodMap =
    viewChild.required(NeighbourhoodMap);

  private readonly mapSection =
    viewChild.required<
      ElementRef<HTMLElement>
    >('mapSection');

  private readonly neighbourhoodSection =
    viewChild.required<
      ElementRef<HTMLElement>
    >('neighbourhoodSection');

  // =============================================
  // CATEGORY STATE
  // =============================================

  readonly selectedCategory =
    signal<LocationFilter>('all');

  readonly categories =
    this.catalogue.categories;

  readonly categoryCounts =
    this.catalogue.categoryCounts;

  readonly totalPoints =
    this.catalogue.totalPoints;

  // =============================================
  // FILTERED POINTS
  // =============================================

  readonly points = computed(() =>

    this.catalogue.getPointsByCategory(

      this.selectedCategory()

    )

  );

  readonly filteredCount =
    computed(() =>

      this.points().length

    );

  readonly hasActiveFilter =
    computed(() =>

      this.selectedCategory() !== 'all'

    );

  readonly selectedCategoryLabel =
    computed(() =>

      this.categories.find(

        category =>

          category.value ===
          this.selectedCategory()

      )?.label ?? 'All Places'

    );

  // =============================================
  // FILTERED MAP MARKERS
  // =============================================

  readonly markers = computed(() =>

    this.catalogue
      .getDisplayMapMarkersByCategory(

        this.selectedCategory()

      )

  );

  // =============================================
  // MAP STATE
  // =============================================

  readonly mapMessage =
    signal<string | null>(null);

  readonly selectedMarker =
    signal<LocationMapMarker | null>(null);

    // =============================================
// URL CATEGORY SYNCHRONIZATION
// =============================================

constructor() {

  this.route.queryParamMap

    .pipe(
      takeUntilDestroyed()
    )

    .subscribe(params => {

      const requestedCategory =
        params.get('category');

      const matchedCategory =
        this.categories.find(

          category =>

            category.value ===
            requestedCategory

        );

      this.selectedCategory.set(

        matchedCategory?.value ?? 'all'

      );

      this.selectedMarker.set(null);

      this.mapMessage.set(null);

    });

}

  readonly mapReady = computed(() =>

    this.neighbourhoodMap()?.ready() ?? false

  );

  // =============================================
  // IMAGE ERROR HANDLING
  // =============================================

  onHeroImageError(): void {

    this.heroImageFailed.set(true);

  }

  onIntroductionImageError(): void {

    this.introductionImageFailed.set(true);

  }

  // =============================================
// CATEGORY SELECTION
// =============================================

selectCategory(
  category: LocationFilter
): void {

  void this.router.navigate(

    [],

    {

      relativeTo: this.route,

      queryParams: {

        category:
          category === 'all'
            ? null
            : category

      },

      queryParamsHandling: 'merge',

      preserveFragment: true

    }

  );

}

  resetFilters(): void {

    this.selectCategory('all');

  }

  // =============================================
  // SCROLL TO NEIGHBOURHOOD
  // =============================================

  exploreNeighbourhood(): void {

    this.neighbourhoodSection()
      .nativeElement
      .scrollIntoView({

        behavior: 'auto',

        block: 'start'

      });

  }

  // =============================================
  // CARD TO MAP INTERACTION
  // =============================================

  focusOnMap(
    point: PointOfInterest
  ): void {

    const focused =
      this.neighbourhoodMap()
        .focusMarker(point.id);

    if (!focused) {

      this.mapMessage.set(

        'The selected map marker is not currently available.'

      );

      return;

    }

    this.mapMessage.set(null);

    this.selectedMarker.set(

      this.markers().find(

        marker => marker.id === point.id

      ) ?? null

    );

    this.mapSection()
      .nativeElement
      .scrollIntoView({

        behavior: 'auto',

        block: 'start'

      });

  }

  // =============================================
  // MAP MARKER SELECTION
  // =============================================

  onMarkerSelected(
    marker: LocationMapMarker
  ): void {

    this.selectedMarker.set(marker);

    this.mapMessage.set(null);

  }

}
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal
} from '@angular/core';

import {
  RouterLink
} from '@angular/router';

import {
  LucideAngularModule,
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Map,
  Building2,
  ShoppingBag,
  GraduationCap,
  HeartPulse,
  Bus,
  Utensils,
  Trees,
  Briefcase,
  Store
} from 'lucide-angular';

import {
  LocationCatalogue
} from '../../../core/services/location-catalogue';

import {
  LocationCategory
} from '../../../core/models/location.model';

import {
  LOCATION_CATEGORY_LABELS
} from '../../../core/constants/location.constants';

import {
  LOCATION_PAGE_CONTENT
} from '../../../core/constants/location-content.constants';

import {
  DEMO_IMAGES
} from '../../../core/constants/demo-images.constants';

@Component({

  selector: 'app-location-preview',

  standalone: true,

  imports: [
    RouterLink,
    LucideAngularModule
  ],

  templateUrl: './location-preview.html',

  styleUrl: './location-preview.scss',

  changeDetection:
    ChangeDetectionStrategy.OnPush

})
export class LocationPreview {

  // =============================================
  // CATALOGUE
  // =============================================

  private readonly catalogue =
    inject(LocationCatalogue);

  // =============================================
  // MARKETING CONTENT
  // =============================================

  readonly content =
    LOCATION_PAGE_CONTENT.homepage;

  readonly previewMode =
    this.catalogue.previewMode;

  // =============================================
  // ICONS
  // =============================================

  readonly ArrowUpRight = ArrowUpRight;

  readonly ArrowRight = ArrowRight;

  readonly MapPin = MapPin;

  readonly Map = Map;

  readonly Building2 = Building2;

  // =============================================
  // CATEGORY ICONS
  // =============================================

  private readonly categoryIcons = {

    shopping: ShoppingBag,

    education: GraduationCap,

    healthcare: HeartPulse,

    transport: Bus,

    dining: Utensils,

    recreation: Trees,

    business: Briefcase,

    'essential-services': Store

  } as const;

  // =============================================
  // PREFERRED HOMEPAGE CATEGORIES
  // =============================================

  private readonly preferredCategories:
    readonly LocationCategory[] = [

      'shopping',

      'education',

      'healthcare',

      'transport',

      'dining',

      'recreation',

      'business',

      'essential-services'

    ];

  readonly maxHighlights = 4;

  // =============================================
  // LOCATION HIGHLIGHTS
  // =============================================

  readonly highlights = computed(() => {

    const counts =
      this.catalogue.categoryCounts();

    return this.preferredCategories

      .filter(category =>

        (counts.get(category) ?? 0) > 0

      )

      .slice(0, this.maxHighlights)

      .map(category => ({

        id: category,

        category,

        title:
          LOCATION_CATEGORY_LABELS[category],

        icon:
          this.categoryIcons[category],

        count:
          counts.get(category) ?? 0

      }));

  });

  readonly hasHighlights =
    computed(() =>

      this.highlights().length > 0

    );

  // =============================================
  // LOCATION AVAILABILITY
  // =============================================

  readonly totalPoints =
    this.catalogue.totalPoints;

  readonly mapAvailable =
    this.catalogue.displayMapAvailable;

  readonly mapPreview =
    this.catalogue.displayMapPreview;

  readonly hasConfirmedLocation =
    computed(() =>

      this.catalogue.mapAvailable() &&

      !this.mapPreview()

    );

  // =============================================
  // IMAGERY
  // =============================================

  readonly image = this.previewMode

    ? DEMO_IMAGES.location.neighbourhood

    : '/images/location/neighbourhood.webp';

  readonly imageFailed =
    signal(false);

  readonly imageAvailable =
    computed(() =>

      Boolean(this.image) &&

      !this.imageFailed()

    );

  // =============================================
  // IMAGE ERROR HANDLING
  // =============================================

  onImageError(): void {

    this.imageFailed.set(true);

  }

}
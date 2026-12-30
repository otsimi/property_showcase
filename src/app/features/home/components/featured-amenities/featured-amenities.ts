import {
  Component,
  computed,
  inject
} from '@angular/core';

import { RouterLink } from '@angular/router';

import {
  LucideAngularModule,
  ArrowUpRight,
  Building2
} from 'lucide-angular';

import {
  HOMEPAGE_CONTENT
} from '../../../../core/data/homepage.data';

import {
  AmenityCatalogue
} from '../../../../core/services/amenity-catalogue';

import {
  AmenityCard
} from '../../../../shared/components/amenity-card/amenity-card';

@Component({
  selector: 'app-featured-amenities',

  imports: [
    RouterLink,
    LucideAngularModule,
    AmenityCard
  ],

  templateUrl: './featured-amenities.html',

  styleUrl: './featured-amenities.scss'
})
export class FeaturedAmenities {

  // =============================================
  // SERVICES
  // =============================================

  private readonly catalogue =
    inject(AmenityCatalogue);

  // =============================================
  // SECTION CONTENT
  // =============================================

  readonly content =
    HOMEPAGE_CONTENT.amenities;

  // =============================================
  // ICONS
  // =============================================

  readonly ArrowUpRight = ArrowUpRight;

  readonly Building2 = Building2;

  // =============================================
  // CONFIGURATION
  // =============================================

  readonly previewMode =
    this.catalogue.previewMode;

  readonly maxFeaturedAmenities = 4;

  // =============================================
  // FEATURED AMENITIES
  // =============================================

  readonly amenities = computed(() =>

    this.catalogue
      .getAmenitiesByCategory('all')
      .filter(amenity => amenity.featured)
      .slice(0, this.maxFeaturedAmenities)

  );

  // =============================================
  // AMENITY COUNTS
  // =============================================

  readonly totalAmenities =
    this.catalogue.totalAmenities;

  readonly featuredCount = computed(() =>

    this.amenities().length

  );

  readonly hasAmenities = computed(() =>

    this.featuredCount() > 0

  );

}
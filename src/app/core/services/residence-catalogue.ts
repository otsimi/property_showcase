import {
  Injectable,
  inject,
  computed,
  signal
} from '@angular/core';

import {
  ResidenceCardData
} from '../models/residence-card.model';

import {
  ResidenceFilters
} from '../models/residence-filter.model';

import {
  PREVIEW_RESIDENCES
} from '../data/homepage.data';

import {
  PROPERTY_CONFIG
} from '../config/property.config';

import { PricingCatalogue } from './pricing-catalogue';
import {
  buildResidencePricingIndex,
  lookupResidencePricing,
  filterResidenceCollection
} from '../utils/residence-commercial.utils';

@Injectable({
  providedIn: 'root'
})
export class ResidenceCatalogue {
  private readonly pricingCatalogue = inject(PricingCatalogue);

  readonly availabilityOptions = this.pricingCatalogue.availabilityOptions;

  private readonly pricingIndex = computed(() =>
    buildResidencePricingIndex(this.pricingCatalogue.offers())
  );

  getCommercialPricing(residenceId: string) {
    return lookupResidencePricing(this.pricingIndex(), residenceId);
  }


  readonly previewMode =
    PROPERTY_CONFIG.development.previewMode;

  private readonly residenceData =
    signal<readonly ResidenceCardData[]>(

      this.previewMode
        ? PREVIEW_RESIDENCES.map(item => ({
            ...item,
            availability: 'on-request' as const,
            isPreview: true
          }))
        : []

    );

  readonly residences =
    this.residenceData.asReadonly();

  readonly totalResidences = computed(
    () => this.residences().length
  );

  readonly bedroomOptions = computed(() => {

    const bedrooms = this.residences()
      .map(item => item.bedrooms);

    return [...new Set(bedrooms)]
      .sort((a, b) => a - b);

  });

  // =============================================
  // FIND RESIDENCE
  // =============================================

  getResidenceById(
    id: string
  ): ResidenceCardData | undefined {

    return this.residences()
      .find(item => item.id === id);

  }

  // =============================================
  // FILTER RESIDENCES
  // =============================================

  filterResidences(filters: ResidenceFilters): ResidenceCardData[] {
    return filterResidenceCollection(
      this.residences(),
      this.pricingIndex(),
      filters
    );
  }
}

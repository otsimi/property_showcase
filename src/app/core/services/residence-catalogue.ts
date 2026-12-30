import {
  Injectable,
  computed,
  signal
} from '@angular/core';

import {
  ResidenceCardData
} from '../models/residence-card.model';

import {
  ResidenceFilters,
  ResidencePurpose
} from '../models/residence-filter.model';

import {
  PREVIEW_RESIDENCES
} from '../data/homepage.data';

import {
  PROPERTY_CONFIG
} from '../config/property.config';

@Injectable({
  providedIn: 'root'
})
export class ResidenceCatalogue {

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

  filterResidences(
    filters: ResidenceFilters
  ): ResidenceCardData[] {

    let results = [...this.residences()];

    if (filters.bedrooms !== null) {

      results = results.filter(
        item => item.bedrooms === filters.bedrooms
      );

    }

    if (filters.availability !== 'all') {

      results = results.filter(
        item =>
          !item.isPreview &&
          item.availability === filters.availability
      );

    }

    if (filters.purpose === 'buy') {

      results = results.filter(
        item =>
          item.isPreview ||
          item.salePrice !== undefined
      );

    }

    if (filters.purpose === 'rent') {

      results = results.filter(
        item =>
          item.isPreview ||
          item.monthlyRent !== undefined
      );

    }

    // Prices are comparable only for one purpose.

    if (
      filters.purpose !== 'all' &&
      (
        filters.minPrice !== null ||
        filters.maxPrice !== null
      )
    ) {

      results = results.filter(item => {

        const price = this.getPrice(
          item,
          filters.purpose
        );

        if (price === undefined) {
          return false;
        }

        if (
          filters.minPrice !== null &&
          price < filters.minPrice
        ) {
          return false;
        }

        if (
          filters.maxPrice !== null &&
          price > filters.maxPrice
        ) {
          return false;
        }

        return true;

      });

    }

    // ===========================================
    // SORT RESULTS
    // ===========================================

    switch (filters.sort) {

      case 'bedrooms-asc':

        results.sort(
          (a, b) => a.bedrooms - b.bedrooms
        );

        break;

      case 'bedrooms-desc':

        results.sort(
          (a, b) => b.bedrooms - a.bedrooms
        );

        break;

      case 'price-asc':
      case 'price-desc':

        if (filters.purpose !== 'all') {

          results.sort((a, b) => {

            const priceA = this.getPrice(
              a,
              filters.purpose
            );

            const priceB = this.getPrice(
              b,
              filters.purpose
            );

            if (
              priceA === undefined &&
              priceB === undefined
            ) {
              return 0;
            }

            if (priceA === undefined) {
              return 1;
            }

            if (priceB === undefined) {
              return -1;
            }

            return filters.sort === 'price-asc'
              ? priceA - priceB
              : priceB - priceA;

          });

        }

        break;

    }

    return results;

  }

  private getPrice(
    residence: ResidenceCardData,
    purpose: ResidencePurpose
  ): number | undefined {

    if (residence.isPreview) {
      return undefined;
    }

    switch (purpose) {

      case 'buy':
        return residence.salePrice;

      case 'rent':
        return residence.monthlyRent;

      default:
        return undefined;

    }

  }

}

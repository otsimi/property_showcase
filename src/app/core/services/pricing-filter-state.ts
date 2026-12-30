import {
    Injectable,
    computed,
    inject,
    signal
  } from '@angular/core';
  
  import {
    ParamMap
  } from '@angular/router';
  
  import {
    PricingCatalogue
  } from './pricing-catalogue';
  
  import {
    CommercialFilterState,
    CommercialTransactionFilter
  } from '../models/pricing-filter.model';
  
  import {
    DEFAULT_COMMERCIAL_FILTERS
  } from '../constants/pricing-filter.constants';
  
  import {
    normalizeCommercialFilters,
    filterCommercialOffers,
    isCommercialPriceRangeValid,
    commercialFiltersFromUrl,
    commercialFiltersToUrl
  } from '../utils/pricing-filter.utils';
  
  @Injectable()
  export class PricingFilterState {
  
    private readonly catalogue =
  
      inject(PricingCatalogue);
  
    // =============================================
    // STATE
    // =============================================
  
    private readonly filterState =
  
      signal<CommercialFilterState>({
  
        ...DEFAULT_COMMERCIAL_FILTERS
  
      });
  
    readonly filters =
  
      this.filterState.asReadonly();
  
    // =============================================
    // CATALOGUE DATA
    // =============================================
  
    readonly allOffers = computed(() => [
  
      ...this.catalogue.saleOffers(),
  
      ...this.catalogue.rentalOffers()
  
    ]);
  
    readonly transactionOffers = computed(() =>
  
      this.allOffers().filter(
  
        offer =>
  
          offer.transactionType ===
  
          this.filters().transactionType
  
      )
  
    );
  
    // =============================================
    // FILTERED RESULTS
    // =============================================
  
    readonly filteredOffers = computed(() =>
  
      filterCommercialOffers(
  
        this.allOffers(),
  
        this.filters()
  
      )
  
    );
  
    readonly totalOffers = computed(() =>
  
      this.transactionOffers().length
  
    );
  
    readonly resultCount = computed(() =>
  
      this.filteredOffers().length
  
    );
  
    readonly hasResults = computed(() =>
  
      this.resultCount() > 0
  
    );
  
    // =============================================
    // VALIDATION
    // =============================================
  
    readonly validPriceRange = computed(() =>
  
      isCommercialPriceRangeValid(this.filters())
  
    );
  
    readonly validationMessage = computed(() =>
  
      this.validPriceRange()
  
        ? ''
  
        : 'Minimum price cannot exceed maximum price.'
  
    );
  
    // =============================================
    // ACTIVE FILTER COUNT
    // =============================================
  
    readonly activeFilterCount = computed(() => {
  
      const filters = this.filters();
  
      return [
  
        filters.residenceType !== 'all',
  
        filters.availability !== 'all',
  
        filters.minPrice !== null,
  
        filters.maxPrice !== null,
  
        filters.sort !== 'recommended'
  
      ].filter(Boolean).length;
  
    });
  
    readonly hasActiveFilters = computed(() =>
  
      this.activeFilterCount() > 0
  
    );
  
    // =============================================
    // UPDATE FILTERS
    // =============================================
  
    updateFilters(
  
      changes: Partial<CommercialFilterState>
  
    ): void {
  
      this.filterState.update(current => {
  
        const transactionChanged =
  
          changes.transactionType !== undefined &&
  
          changes.transactionType !==
  
            current.transactionType;
  
        return normalizeCommercialFilters({
  
          ...current,
  
          ...(transactionChanged
  
            ? {
  
                minPrice: null,
  
                maxPrice: null
  
              }
  
            : {}),
  
          ...changes
  
        });
  
      });
  
    }
  
    selectTransaction(
  
      transactionType: CommercialTransactionFilter
  
    ): void {
  
      this.updateFilters({
  
        transactionType
  
      });
  
    }
  
    // =============================================
    // RESET
    // =============================================
  
    resetFilters(): void {
  
      const transactionType =
  
        this.filters().transactionType;
  
      this.filterState.set({
  
        ...DEFAULT_COMMERCIAL_FILTERS,
  
        transactionType
  
      });
  
    }
  
    resetAll(): void {
  
      this.filterState.set({
  
        ...DEFAULT_COMMERCIAL_FILTERS
  
      });
  
    }
  
    // =============================================
    // URL SYNCHRONIZATION
    // =============================================
  
    restoreFromUrl(params: ParamMap): void {
  
      this.filterState.set(
  
        commercialFiltersFromUrl(params)
  
      );
  
    }
  
    getQueryParams() {
  
      return commercialFiltersToUrl(
  
        this.filters()
  
      );
  
    }
  
  }
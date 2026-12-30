import {

    Injectable,
    computed,
    signal
  
  } from '@angular/core';
  
  import {
  
    PROPERTY_CONFIG
  
  } from '../config/property.config';
  
  import {
  
    PricingOffer,
    PricingFilters,
    PricingSort,
    PricingSummary,
    TransactionType,
    TransactionFilter,
    ResidenceType,
    AvailabilityStatus
  
  } from '../models/pricing.model';
  
  import {
  
    PRICING_CONFIG,
    PREVIEW_PRICING_OFFERS,
    CONFIRMED_PRICING_OFFERS,
    DEFAULT_PRICING_FILTERS,
    TRANSACTION_FILTERS,
    RESIDENCE_TYPE_FILTERS,
    AVAILABILITY_FILTERS,
    PRICING_SORT_OPTIONS
  
  } from '../constants/pricing.constants';
  
  import {
  
    getNumericPrice,
    hasAvailableInventory,
    validatePricingOffer
  
  } from '../utils/pricing.utils';
  
  @Injectable({
  
    providedIn: 'root'
  
  })
  export class PricingCatalogue {
  
    // =============================================
    // PREVIEW CONFIGURATION
    // =============================================
  
    readonly previewMode =
  
      PROPERTY_CONFIG.development.previewMode;
  
    // =============================================
    // FILTER OPTIONS
    // =============================================
  
    readonly transactionOptions =
  
      TRANSACTION_FILTERS;
  
    readonly residenceOptions =
  
      RESIDENCE_TYPE_FILTERS;
  
    readonly availabilityOptions =
  
      AVAILABILITY_FILTERS;
  
    readonly sortOptions =
  
      PRICING_SORT_OPTIONS;
  
    // =============================================
    // PRIVATE DATA STATE
    // =============================================
  
    private readonly offersState =
  
      signal<readonly PricingOffer[]>(
  
        this.previewMode
  
          ? PREVIEW_PRICING_OFFERS
  
          : CONFIRMED_PRICING_OFFERS
  
      );
  
    // =============================================
    // PUBLIC READ-ONLY DATA
    // =============================================
  
    readonly offers = computed(() =>
  
      this.offersState()
  
        .filter(offer => offer.active)
  
        .filter(offer =>
  
          this.previewMode || !offer.isPreview
  
        )
  
        .sort((a, b) =>
  
          a.sortOrder - b.sortOrder
  
        )
  
    );
  
    // =============================================
    // SALE OFFERS
    // =============================================
  
    readonly saleOffers = computed(() =>
  
      this.offers().filter(offer =>
  
        offer.transactionType === 'sale'
  
      )
  
    );
  
    // =============================================
    // RENTAL OFFERS
    // =============================================
  
    readonly rentalOffers = computed(() =>
  
      this.offers().filter(offer =>
  
        offer.transactionType === 'rent'
  
      )
  
    );
  
    // =============================================
    // AVAILABLE OFFERS
    // =============================================
  
    readonly availableOffers = computed(() =>
  
      this.offers().filter(
  
        hasAvailableInventory
  
      )
  
    );
  
    // =============================================
    // FEATURED OFFERS
    // =============================================
  
    readonly featuredOffers = computed(() =>
  
      this.availableOffers()
  
        .filter(offer => offer.featured)
  
        .slice(
  
          0,
  
          PRICING_CONFIG.maxFeaturedOffers
  
        )
  
    );
  
    // =============================================
    // COUNTS
    // =============================================
  
    readonly totalOffers = computed(() =>
  
      this.offers().length
  
    );
  
    readonly hasOffers = computed(() =>
  
      this.totalOffers() > 0
  
    );
  
    // =============================================
    // TRANSACTION COUNTS
    // =============================================
  
    readonly transactionCounts = computed(() => {
  
      const counts =
  
        new Map<TransactionFilter, number>();
  
      counts.set('all', this.totalOffers());
  
      counts.set(
  
        'sale',
  
        this.saleOffers().length
  
      );
  
      counts.set(
  
        'rent',
  
        this.rentalOffers().length
  
      );
  
      return counts as
  
        ReadonlyMap<TransactionFilter, number>;
  
    });
  
    // =============================================
    // COMMERCIAL SUMMARY
    // =============================================
  
    readonly summary = computed<PricingSummary>(() => ({
  
      totalOffers:
  
        this.totalOffers(),
  
      saleOffers:
  
        this.saleOffers().length,
  
      rentalOffers:
  
        this.rentalOffers().length,
  
      availableOffers:
  
        this.availableOffers().length,
  
      featuredOffers:
  
        this.featuredOffers().length,
  
      knownAvailableUnits:
  
        this.availableOffers().reduce(
  
          (total, offer) =>
  
            total +
  
            (offer.availability.availableUnits ?? 0),
  
          0
  
        ),
  
      unknownInventoryOffers:
  
        this.offers().filter(offer =>
  
          offer.availability.availableUnits === undefined
  
        ).length
  
    }));
  
    // =============================================
    // GET OFFER BY ID
    // =============================================
  
    getOfferById(
  
      id: string
  
    ): PricingOffer | undefined {
  
      return this.offers().find(offer =>
  
        offer.id === id
  
      );
  
    }
  
    // =============================================
    // GET OFFERS BY TRANSACTION
    // =============================================
  
    getOffersByTransaction(
  
      transaction: TransactionFilter
  
    ): readonly PricingOffer[] {
  
      if (transaction === 'all') {
  
        return this.offers();
  
      }
  
      return this.offers().filter(offer =>
  
        offer.transactionType === transaction
  
      );
  
    }
  
    // =============================================
    // GET OFFERS BY RESIDENCE ID
    // =============================================
  
    getOffersByResidence(
  
      residenceId: string
  
    ): readonly PricingOffer[] {
  
      return this.offers().filter(offer =>
  
        offer.residenceId === residenceId
  
      );
  
    }
  
    // =============================================
    // GET OFFERS BY RESIDENCE TYPE
    // =============================================
  
    getOffersByResidenceType(
  
      residenceType: ResidenceType
  
    ): readonly PricingOffer[] {
  
      return this.offers().filter(offer =>
  
        offer.residenceType === residenceType
  
      );
  
    }
  
    // =============================================
    // GET OFFERS BY AVAILABILITY
    // =============================================
  
    getOffersByAvailability(
  
      status: AvailabilityStatus
  
    ): readonly PricingOffer[] {
  
      return this.offers().filter(offer =>
  
        offer.availability.status === status
  
      );
  
    }
  
    // =============================================
    // STARTING PRICE
    // =============================================
  
    getStartingPrice(
  
      transactionType: TransactionType,
  
      currency: string = PRICING_CONFIG.defaultCurrency
  
    ): number | null {
  
      const prices = this.availableOffers()
  
        .filter(offer =>
  
          offer.transactionType === transactionType &&
  
          offer.price.currency === currency
  
        )
  
        .map(offer =>
  
          getNumericPrice(offer.price)
  
        )
  
        .filter(
  
          (price): price is number =>
  
            price !== null
  
        );
  
      return prices.length
  
        ? Math.min(...prices)
  
        : null;
  
    }
  
    // =============================================
    // FILTER COMMERCIAL OFFERS
    // =============================================
  
    getFilteredOffers(
  
      filters: PricingFilters = DEFAULT_PRICING_FILTERS,
  
      sort: PricingSort = 'recommended'
  
    ): readonly PricingOffer[] {
  
      const hasPriceFilter =
  
        filters.minPrice !== undefined ||
  
        filters.maxPrice !== undefined;
  
      // Price ranges must compare like-for-like
      // transactions and currencies.
  
      if (
  
        hasPriceFilter &&
  
        filters.transactionType === 'all'
  
      ) {
  
        return [];
  
      }
  
      const currency =
  
        filters.currency ??
  
        PRICING_CONFIG.defaultCurrency;
  
      const filtered = this.offers().filter(offer => {
  
        // -----------------------------------------
        // TRANSACTION FILTER
        // -----------------------------------------
  
        if (
  
          filters.transactionType !== 'all' &&
  
          offer.transactionType !==
  
            filters.transactionType
  
        ) {
  
          return false;
  
        }
  
        // -----------------------------------------
        // RESIDENCE FILTER
        // -----------------------------------------
  
        if (
  
          filters.residenceType !== 'all' &&
  
          offer.residenceType !==
  
            filters.residenceType
  
        ) {
  
          return false;
  
        }
  
        // -----------------------------------------
        // AVAILABILITY FILTER
        // -----------------------------------------
  
        if (
  
          filters.availability !== 'all' &&
  
          offer.availability.status !==
  
            filters.availability
  
        ) {
  
          return false;
  
        }
  
        // -----------------------------------------
        // CURRENCY FILTER
        // -----------------------------------------
  
        if (
  
          (filters.currency || hasPriceFilter) &&
  
          offer.price.currency !== currency
  
        ) {
  
          return false;
  
        }
  
        // -----------------------------------------
        // PRICE FILTER
        // -----------------------------------------
  
        const amount = getNumericPrice(offer.price);
  
        if (hasPriceFilter && amount === null) {
  
          return false;
  
        }
  
        if (
  
          amount !== null &&
  
          filters.minPrice !== undefined &&
  
          amount < filters.minPrice
  
        ) {
  
          return false;
  
        }
  
        if (
  
          amount !== null &&
  
          filters.maxPrice !== undefined &&
  
          amount > filters.maxPrice
  
        ) {
  
          return false;
  
        }
  
        return true;
  
      });
  
      return this.sortOffers(filtered, sort);
  
    }
  
    // =============================================
    // SORT COMMERCIAL OFFERS
    // =============================================
  
    private sortOffers(
  
      offers: readonly PricingOffer[],
  
      sort: PricingSort
  
    ): readonly PricingOffer[] {
  
      const result = [...offers];
  
      const transactions = new Set(
  
        result.map(offer => offer.transactionType)
  
      );
  
      const currencies = new Set(
  
        result.map(offer => offer.price.currency)
  
      );
  
      // Avoid comparing monthly rent with
      // purchase prices or different currencies.
  
      if (
  
        sort === 'recommended' ||
  
        transactions.size > 1 ||
  
        currencies.size > 1
  
      ) {
  
        return result.sort((a, b) =>
  
          a.sortOrder - b.sortOrder
  
        );
  
      }
  
      return result.sort((a, b) => {
  
        const priceA = getNumericPrice(a.price);
  
        const priceB = getNumericPrice(b.price);
  
        // Price-on-request offers remain last.
  
        if (priceA === null && priceB === null) {
  
          return a.sortOrder - b.sortOrder;
  
        }
  
        if (priceA === null) {
  
          return 1;
  
        }
  
        if (priceB === null) {
  
          return -1;
  
        }
  
        return sort === 'price-ascending'
  
          ? priceA - priceB
  
          : priceB - priceA;
  
      });
  
    }
  
    // =============================================
    // DATA VALIDATION
    // =============================================
  
    readonly validationErrors = computed(() => {
  
      const errors: string[] = [];
  
      const ids = new Set<string>();
  
      for (const offer of this.offersState()) {
  
        if (ids.has(offer.id)) {
  
          errors.push(
  
            `Duplicate offer ID: ${offer.id}`
  
          );
  
        }
  
        ids.add(offer.id);
  
        for (
  
          const error of validatePricingOffer(offer)
  
        ) {
  
          errors.push(
  
            `${offer.id}: ${error}`
  
          );
  
        }
  
      }
  
      return errors;
  
    });
  
    readonly isCatalogueValid = computed(() =>
  
      this.validationErrors().length === 0
  
    );
  
  }
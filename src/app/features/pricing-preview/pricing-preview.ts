import {
  Component,
  inject,
  signal
} from '@angular/core';

import {
  PricingCatalogue
} from '../../core/services/pricing-catalogue';

import {
  PricingOffer
} from '../../core/models/pricing.model';

import {
  PricingCard
} from '../../shared/components/pricing-card/pricing-card';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import {
  takeUntilDestroyed
} from '@angular/core/rxjs-interop';

import {
  PricingFilters
} from '../../shared/components/pricing-filters/pricing-filters';

import {
  PricingFilterState
} from '../../core/services/pricing-filter-state';

import {
  CommercialFilterState
} from '../../core/models/pricing-filter.model';

@Component({

  selector: 'app-pricing-preview',

  imports: [

    PricingCard,

    PricingFilters

  ],

  providers: [

    PricingFilterState

  ],

  templateUrl: './pricing-preview.html',

  styleUrl: './pricing-preview.scss'

})
export class PricingPreview {

  private readonly catalogue =

    inject(PricingCatalogue);

  readonly saleOffers =

    this.catalogue.saleOffers;

  readonly rentalOffers =

    this.catalogue.rentalOffers;

  readonly featuredOffers =

    this.catalogue.featuredOffers;

  readonly summary =

    this.catalogue.summary;

  readonly validationErrors =

    this.catalogue.validationErrors;

  readonly selectedOffer =

    signal<PricingOffer | null>(null);

  readonly actionMessage =

    signal('');

    // =============================================
// FILTER STATE
// =============================================

readonly filterState =

inject(PricingFilterState);

private readonly route =

inject(ActivatedRoute);

private readonly router =

inject(Router);

// =============================================
// URL RESTORATION
// =============================================

constructor() {

this.route.queryParamMap

  .pipe(takeUntilDestroyed())

  .subscribe(params => {

    this.filterState.restoreFromUrl(params);

  });

}

// =============================================
// FILTER ACTIONS
// =============================================

onFiltersChanged(

changes: Partial<CommercialFilterState>

): void {

this.filterState.updateFilters(changes);

this.synchronizeFilters();

}

onResetFilters(): void {

this.filterState.resetFilters();

this.synchronizeFilters();

}

private synchronizeFilters(): void {

void this.router.navigate([], {

  relativeTo: this.route,

  queryParams:

    this.filterState.getQueryParams(),

  queryParamsHandling: 'merge',

  replaceUrl: true,

  preserveFragment: true

});

}

  onEnquire(offer: PricingOffer): void {

    this.selectedOffer.set(offer);

    this.actionMessage.set(

      `Enquiry event received: ${offer.title} (${offer.transactionType}). No enquiry has been submitted.`

    );

  }

  onViewResidence(offer: PricingOffer): void {

    this.selectedOffer.set(offer);

    this.actionMessage.set(

      `Residence event received: ${offer.residenceId}`

    );

  }

  clearSelection(): void {

    this.selectedOffer.set(null);

    this.actionMessage.set('');

  }

}
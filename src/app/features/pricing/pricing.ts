import {
  Component,
  computed,
  inject,
  signal
} from '@angular/core';

import {
  ActivatedRoute,
  Router,
  RouterLink,
} from '@angular/router';

import {
  ViewportScroller
} from '@angular/common';

import {
  takeUntilDestroyed
} from '@angular/core/rxjs-interop';

import {
  LucideAngularModule,
  ArrowDown,
  ArrowUpRight,
  ChevronRight,
  KeyRound,
  CalendarDays,
  Building2,
  Search,
  SearchX,
  MessageSquare,
  Info,
  CircleAlert,
  RotateCcw,
  Plus
} from 'lucide-angular';

import {
  PROPERTY_CONFIG
} from '../../core/config/property.config';

import {
  DEMO_IMAGES
} from '../../core/constants/demo-images.constants';

import {
  PRICING_PAGE_CONTENT,
  PRICING_GUIDANCE_STEPS,
  PRICING_FAQS
} from '../../core/constants/pricing-page.constants';

import {
  CommercialFilterState,
  CommercialTransactionFilter
} from '../../core/models/pricing-filter.model';

import {
  PricingCatalogue
} from '../../core/services/pricing-catalogue';

import {
  PricingFilterState
} from '../../core/services/pricing-filter-state';

import {
  PricingCard
} from '../../shared/components/pricing-card/pricing-card';

import {
  PricingFilters
} from '../../shared/components/pricing-filters/pricing-filters';

import {
  PricingOffer
} from '../../core/models/pricing.model';

@Component({

  selector: 'app-pricing',

  imports: [

    RouterLink,

    LucideAngularModule,

    PricingCard,

    PricingFilters

  ],

  providers: [

    PricingFilterState

  ],

  templateUrl: './pricing.html',

  styleUrl: './pricing.scss'

})
export class Pricing {

  // =============================================
  // DEPENDENCIES
  // =============================================

  private readonly catalogue =
    inject(PricingCatalogue);

  private readonly router =
    inject(Router);

  private readonly route =
    inject(ActivatedRoute);

  private readonly viewportScroller =
    inject(ViewportScroller);

  readonly filterState =
    inject(PricingFilterState);

  // =============================================
  // PAGE CONTENT
  // =============================================

  readonly content = PRICING_PAGE_CONTENT;

  readonly guidanceSteps = PRICING_GUIDANCE_STEPS;

  readonly faqs = PRICING_FAQS;

  readonly previewMode =
    PROPERTY_CONFIG.development.previewMode;

  // =============================================
  // HERO IMAGE
  // =============================================

  readonly heroImage = this.previewMode

    ? DEMO_IMAGES.property.hero

    : '/images/property/pricing-hero.webp';

  readonly heroImageFailed = signal(false);

  readonly heroImageAvailable = computed(() =>

    !!this.heroImage && !this.heroImageFailed()

  );

  // =============================================
  // ICONS
  // =============================================

  readonly ArrowDown = ArrowDown;

  readonly ArrowUpRight = ArrowUpRight;

  readonly ChevronRight = ChevronRight;

  readonly KeyRound = KeyRound;

  readonly CalendarDays = CalendarDays;

  readonly Building2 = Building2;

  readonly SearchX = SearchX;

  readonly Info = Info;

  readonly CircleAlert = CircleAlert;

  readonly RotateCcw = RotateCcw;

  readonly Plus = Plus;

  private readonly guidanceIcons = {

    search: Search,

    message: MessageSquare,

    calendar: CalendarDays

  } as const;

  // =============================================
  // COMMERCIAL SUMMARY
  // =============================================

  readonly saleOffers = this.catalogue.saleOffers;

  readonly rentalOffers = this.catalogue.rentalOffers;

  readonly saleCount = computed(() =>

    this.saleOffers().length

  );

  readonly rentalCount = computed(() =>

    this.rentalOffers().length

  );

  readonly totalCommercialOffers = computed(() =>

    this.saleCount() + this.rentalCount()

  );

  readonly selectedTransaction = computed(() =>

    this.filterState.filters().transactionType

  );

  readonly resultsHeading = computed(() =>

    this.selectedTransaction() === 'sale'

      ? 'Residences for Sale'

      : 'Residences for Rent'

  );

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

  selectTransaction(

    transactionType: CommercialTransactionFilter

  ): void {

    this.filterState.selectTransaction(transactionType);

    this.synchronizeFilters();

    this.scrollToAvailability();

  }

  private synchronizeFilters(): void {

    void this.router.navigate([], {

      relativeTo: this.route,

      queryParams: this.filterState.getQueryParams(),

      queryParamsHandling: 'merge',

      replaceUrl: true,

      preserveFragment: true

    });

  }

  // =============================================
  // PAGE ACTIONS
  // =============================================

  scrollToAvailability(): void {

    this.viewportScroller.scrollToAnchor(

      'commercial-availability'

    );

  }

  onHeroImageError(): void {

    this.heroImageFailed.set(true);

  }

  getGuidanceIcon(icon: string) {

    return this.guidanceIcons[

      icon as keyof typeof this.guidanceIcons

    ] ?? Building2;

  }

  formatOfferCount(count: number): string {

    return count === 1

      ? '1 commercial offer'

      : `${count} commercial offers`;

  }

  // =============================================
  // COMMERCIAL ENQUIRIES
  // =============================================

  onEnquire(offer: PricingOffer): void {

    void this.router.navigate(['/inquiries'], {
  
      queryParams: {
        enquiry: 'pricing',
        offer: offer.id,
        transaction: offer.transactionType,
        residence: offer.residenceId ?? offer.residenceType
      }
  
    });
  
  }

  onViewResidence(offer: PricingOffer): void {

    if (!offer.residenceId) {
      return;
    }
  
    void this.router.navigate([
      '/residences',
      offer.residenceId
    ]);
  
  }

}
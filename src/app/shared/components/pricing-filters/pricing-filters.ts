import {
  Component,
  computed,
  input,
  output
} from '@angular/core';

import {
  LucideAngularModule,
  KeyRound,
  CalendarDays,
  SlidersHorizontal,
  RotateCcw,
  CircleAlert
} from 'lucide-angular';

import {
  CommercialFilterState,
  CommercialTransactionFilter,
  CommercialResidenceFilter,
  CommercialAvailabilityFilter,
  CommercialSortOption
} from '../../../core/models/pricing-filter.model';

import {
  COMMERCIAL_TRANSACTION_OPTIONS,
  COMMERCIAL_RESIDENCE_OPTIONS,
  COMMERCIAL_AVAILABILITY_OPTIONS,
  COMMERCIAL_SORT_OPTIONS
} from '../../../core/constants/pricing-filter.constants';

import {
  normalizeCommercialPrice,
  isCommercialPriceRangeValid
} from '../../../core/utils/pricing-filter.utils';

@Component({

  selector: 'app-pricing-filters',

  imports: [

    LucideAngularModule

  ],

  templateUrl: './pricing-filters.html',

  styleUrl: './pricing-filters.scss'

})
export class PricingFilters {

  // =============================================
  // INPUTS
  // =============================================

  readonly filters =

    input.required<CommercialFilterState>();

  readonly resultCount = input(0);

  readonly totalOffers = input(0);

  readonly activeFilterCount = input(0);

  readonly idPrefix = input('commercial-filter');

  // =============================================
  // OUTPUTS
  // =============================================

  readonly filtersChanged =

    output<Partial<CommercialFilterState>>();

  readonly resetRequested = output<void>();

  // =============================================
  // OPTIONS
  // =============================================

  readonly transactionOptions =

    COMMERCIAL_TRANSACTION_OPTIONS;

  readonly residenceOptions =

    COMMERCIAL_RESIDENCE_OPTIONS;

  readonly availabilityOptions =

    COMMERCIAL_AVAILABILITY_OPTIONS;

  readonly sortOptions =

    COMMERCIAL_SORT_OPTIONS;

  // =============================================
  // ICONS
  // =============================================

  readonly KeyRound = KeyRound;

  readonly CalendarDays = CalendarDays;

  readonly SlidersHorizontal = SlidersHorizontal;

  readonly RotateCcw = RotateCcw;

  readonly CircleAlert = CircleAlert;

  // =============================================
  // COMPUTED STATE
  // =============================================

  readonly isSale = computed(() =>

    this.filters().transactionType === 'sale'

  );

  readonly budgetLabel = computed(() =>

    this.isSale()

      ? 'Purchase Budget'

      : 'Monthly Rental Budget'

  );

  readonly validPriceRange = computed(() =>

    isCommercialPriceRangeValid(this.filters())

  );

  readonly resultLabel = computed(() => {

    const count = this.resultCount();

    return count === 1

      ? '1 matching offer'

      : `${count} matching offers`;

  });

  // =============================================
  // EVENT HANDLERS
  // =============================================

  selectTransaction(

    transactionType: CommercialTransactionFilter

  ): void {

    this.filtersChanged.emit({

      transactionType

    });

  }

  selectResidence(value: string): void {

    this.filtersChanged.emit({

      residenceType:

        value as CommercialResidenceFilter

    });

  }

  selectAvailability(value: string): void {

    this.filtersChanged.emit({

      availability:

        value as CommercialAvailabilityFilter

    });

  }

  updateMinimumPrice(value: string): void {

    this.filtersChanged.emit({

      minPrice: normalizeCommercialPrice(value)

    });

  }

  updateMaximumPrice(value: string): void {

    this.filtersChanged.emit({

      maxPrice: normalizeCommercialPrice(value)

    });

  }

  selectSort(value: string): void {

    this.filtersChanged.emit({

      sort: value as CommercialSortOption

    });

  }

  resetFilters(): void {

    this.resetRequested.emit();

  }

}
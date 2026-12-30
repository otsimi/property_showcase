import {
  Component,
  computed,
  inject,
  signal
} from '@angular/core';

import {
  ActivatedRoute,
  RouterLink
} from '@angular/router';

import {
  takeUntilDestroyed
} from '@angular/core/rxjs-interop';

import {
  LucideAngularModule,
  ArrowUpRight,
  ChevronRight,
  SlidersHorizontal,
  RotateCcw,
  SearchX,
  Building2,
  Columns3
} from 'lucide-angular';

import {
  ResidenceCard
} from '../../shared/components/residence-card/residence-card';

import {
  ResidenceCatalogue
} from '../../core/services/residence-catalogue';

import {
  ResidenceFilters,
  ResidencePurpose,
  ResidenceSort,
  DEFAULT_RESIDENCE_FILTERS
} from '../../core/models/residence-filter.model';

@Component({
  selector: 'app-residences',
  imports: [
    RouterLink,
    ResidenceCard,
    LucideAngularModule
  ],
  templateUrl: './residences.html',
  styleUrl: './residences.scss'
})
export class Residences {

  private readonly catalogue =
    inject(ResidenceCatalogue);

  private readonly route =
    inject(ActivatedRoute);

  // =============================================
  // ICONS
  // =============================================

  readonly ArrowUpRight = ArrowUpRight;
  readonly ChevronRight = ChevronRight;
  readonly SlidersHorizontal = SlidersHorizontal;
  readonly RotateCcw = RotateCcw;
  readonly SearchX = SearchX;
  readonly Building2 = Building2;
  readonly Columns3 = Columns3;

  // =============================================
  // STATE
  // =============================================

  readonly previewMode =
    this.catalogue.previewMode;

  readonly bedroomOptions =
    this.catalogue.bedroomOptions;

  readonly totalResidences =
    this.catalogue.totalResidences;

  readonly filters =
    signal<ResidenceFilters>({
      ...DEFAULT_RESIDENCE_FILTERS
    });

  readonly filteredResidences = computed(
    () => this.catalogue.filterResidences(
      this.filters()
    )
  );

  readonly resultCount = computed(
    () => this.filteredResidences().length
  );

  readonly hasActiveFilters = computed(() => {

    const filters = this.filters();

    return (
      filters.purpose !== 'all' ||
      filters.bedrooms !== null ||
      filters.availability !== 'all' ||
      filters.minPrice !== null ||
      filters.maxPrice !== null ||
      filters.sort !== 'default'
    );

  });

  // =============================================
  // HOMEPAGE NAVIGATION
  // =============================================

  constructor() {

    this.route.queryParamMap
      .pipe(takeUntilDestroyed())
      .subscribe(params => {

        const design = params.get('design');

        if (!design) {
          return;
        }

        const residence =
          this.catalogue.getResidenceById(design);

        if (residence) {

          this.filters.update(current => ({
            ...current,
            bedrooms: residence.bedrooms
          }));

        }

      });

  }

  // =============================================
  // FILTER ACTIONS
  // =============================================

  setPurpose(value: string): void {

    if (
      value !== 'all' &&
      value !== 'buy' &&
      value !== 'rent'
    ) {
      return;
    }

    const purpose: ResidencePurpose = value;

    this.filters.update(current => ({
      ...current,
      purpose,
      minPrice: null,
      maxPrice: null,
      sort: 'default'
    }));

  }

  setBedrooms(value: string): void {

    const bedrooms =
      value === 'all'
        ? null
        : Number(value);

    if (
      bedrooms !== null &&
      !this.bedroomOptions().includes(bedrooms)
    ) {
      return;
    }

    this.filters.update(current => ({
      ...current,
      bedrooms
    }));

  }

  setAvailability(value: string): void {

    if (
      value !== 'all' &&
      value !== 'available' &&
      value !== 'limited' &&
      value !== 'reserved' &&
      value !== 'unavailable' &&
      value !== 'on-request'
    ) {
      return;
    }

    this.filters.update(current => ({
      ...current,
      availability: value
    }));

  }

  setSort(value: string): void {

    const options: ResidenceSort[] = [
      'default',
      'bedrooms-asc',
      'bedrooms-desc',
      'price-asc',
      'price-desc'
    ];

    if (!options.includes(value as ResidenceSort)) {
      return;
    }

    this.filters.update(current => ({
      ...current,
      sort: value as ResidenceSort
    }));

  }

  resetFilters(): void {

    this.filters.set({
      ...DEFAULT_RESIDENCE_FILTERS
    });

  }

}

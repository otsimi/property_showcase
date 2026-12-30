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
  Building2,
  ArrowLeft,
  ArrowUpRight,
  Columns3,
  X
} from 'lucide-angular';

import {
  ResidenceCatalogue
} from '../../../core/services/residence-catalogue';

@Component({
  selector: 'app-residence-comparison',
  imports: [
    RouterLink,
    LucideAngularModule
  ],
  templateUrl: './residence-comparison.html',
  styleUrl: './residence-comparison.scss'
})
export class ResidenceComparison {

  private readonly catalogue =
    inject(ResidenceCatalogue);

  private readonly route =
    inject(ActivatedRoute);

  readonly Building2 = Building2;
  readonly ArrowLeft = ArrowLeft;
  readonly ArrowUpRight = ArrowUpRight;
  readonly Columns3 = Columns3;
  readonly X = X;

  readonly maxSelections = 3;

  readonly residences =
    this.catalogue.residences;

  readonly selectedIds =
    signal<readonly string[]>([]);

  readonly selectedResidences = computed(
    () => this.residences().filter(
      item => this.selectedIds().includes(item.id)
    )
  );

  commercialPricing(residenceId: string) {
    return this.catalogue.getCommercialPricing(residenceId);
  }

  constructor() {

    this.route.queryParamMap
      .pipe(takeUntilDestroyed())
      .subscribe(params => {

        const ids = params.get('ids');

        if (!ids) {

          this.selectedIds.set(
            this.residences()
              .slice(0, this.maxSelections)
              .map(item => item.id)
          );

          return;

        }

        const validIds = [...new Set(ids.split(','))]
          .filter(id =>
            this.residences().some(
              item => item.id === id
            )
          )
          .slice(0, this.maxSelections);

        this.selectedIds.set(validIds);

      });

  }

  toggleResidence(id: string): void {

    this.selectedIds.update(current => {

      if (current.includes(id)) {

        return current.filter(
          selected => selected !== id
        );

      }

      if (current.length >= this.maxSelections) {
        return current;
      }

      return [...current, id];

    });

  }

  clearSelection(): void {
    this.selectedIds.set([]);
  }

}

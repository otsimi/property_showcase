import {
  Component,
  computed,
  inject,
  input,
  signal
} from '@angular/core';

import { RouterLink } from '@angular/router';

import {
  LucideAngularModule,
  BedDouble,
  Bath,
  Maximize,
  Building2,
  ArrowUpRight
} from 'lucide-angular';

import {
  ResidenceCardData
} from '../../../core/models/residence-card.model';

import { ResidenceCatalogue } from '../../../core/services/residence-catalogue';

@Component({
  selector: 'app-residence-card',
  imports: [
    RouterLink,
    LucideAngularModule
  ],
  templateUrl: './residence-card.html',
  styleUrl: './residence-card.scss'
})
export class ResidenceCard {
  private readonly catalogue = inject(ResidenceCatalogue);


  readonly residence = input.required<ResidenceCardData>();

  readonly imageFailed = signal(false);

  readonly BedDouble = BedDouble;
  readonly Bath = Bath;
  readonly Maximize = Maximize;
  readonly Building2 = Building2;
  readonly ArrowUpRight = ArrowUpRight;

  readonly commercialPricing = computed(() =>
    this.catalogue.getCommercialPricing(this.residence().id)
  );

  readonly commercialRows = computed(() => {
    const pricing = this.commercialPricing();
    return [pricing.sale, pricing.rent].filter(summary => summary.offer !== null);
  });

  readonly commercialPreview = computed(() =>
    this.commercialRows().some(summary => summary.offer?.isPreview === true)
  );

  onImageError(): void {
    this.imageFailed.set(true);
  }

}

import {
  Component,
  input,
  signal
} from '@angular/core';

import { CurrencyPipe } from '@angular/common';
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
  ResidenceCardData,
  ResidenceAvailability
} from '../../../core/models/residence-card.model';

@Component({
  selector: 'app-residence-card',
  imports: [
    RouterLink,
    CurrencyPipe,
    LucideAngularModule
  ],
  templateUrl: './residence-card.html',
  styleUrl: './residence-card.scss'
})
export class ResidenceCard {

  readonly residence = input.required<ResidenceCardData>();

  readonly imageFailed = signal(false);

  readonly BedDouble = BedDouble;
  readonly Bath = Bath;
  readonly Maximize = Maximize;
  readonly Building2 = Building2;
  readonly ArrowUpRight = ArrowUpRight;

  readonly availabilityLabels:
    Record<ResidenceAvailability, string> = {

      available: 'Available',
      limited: 'Limited Availability',
      reserved: 'Reserved',
      unavailable: 'Unavailable',
      'on-request': 'Inquire for Availability'

    };

  onImageError(): void {
    this.imageFailed.set(true);
  }

}

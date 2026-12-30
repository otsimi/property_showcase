import {
  Component,
  computed,
  inject,
  linkedSignal
} from '@angular/core';

import {
  ActivatedRoute,
  RouterLink
} from '@angular/router';

import {
  toSignal
} from '@angular/core/rxjs-interop';

import {
  CurrencyPipe
} from '@angular/common';

import {
  LucideAngularModule,
  ArrowUpRight,
  ArrowLeft,
  BedDouble,
  Bath,
  Maximize,
  Car,
  CalendarDays,
  Check,
  Building2,
  DraftingCompass,
  Download,
  Columns3,
  ChevronRight
} from 'lucide-angular';

import {
  ResidenceCatalogue
} from '../../../core/services/residence-catalogue';

import {
  ResidenceGalleryImage,
  ResidenceAvailability
} from '../../../core/models/residence-card.model';

import {
  ResidenceGallery
} from '../../../shared/components/residence-gallery/residence-gallery';

import {
  ResidenceCard
} from '../../../shared/components/residence-card/residence-card';

@Component({
  selector: 'app-residence-detail',
  imports: [
    RouterLink,
    CurrencyPipe,
    LucideAngularModule,
    ResidenceGallery,
    ResidenceCard
  ],
  templateUrl: './residence-detail.html',
  styleUrl: './residence-detail.scss'
})
export class ResidenceDetail {

  private readonly route = inject(ActivatedRoute);

  private readonly catalogue =
    inject(ResidenceCatalogue);

  private readonly params = toSignal(
    this.route.paramMap,
    {
      initialValue: this.route.snapshot.paramMap
    }
  );

  readonly ArrowUpRight = ArrowUpRight;
  readonly ArrowLeft = ArrowLeft;
  readonly BedDouble = BedDouble;
  readonly Bath = Bath;
  readonly Maximize = Maximize;
  readonly Car = Car;
  readonly CalendarDays = CalendarDays;
  readonly Check = Check;
  readonly Building2 = Building2;
  readonly DraftingCompass = DraftingCompass;
  readonly Download = Download;
  readonly Columns3 = Columns3;
  readonly ChevronRight = ChevronRight;

  readonly residenceId = computed(
    () => this.params().get('id') ?? ''
  );

  readonly residence = computed(
    () => this.catalogue.getResidenceById(
      this.residenceId()
    )
  );

  readonly floorPlanFailed = linkedSignal(
    () => {
      this.residenceId();
      return false;
    }
  );

  readonly availabilityLabels:
    Record<ResidenceAvailability, string> = {

      available: 'Available',
      limited: 'Limited Availability',
      reserved: 'Reserved',
      unavailable: 'Unavailable',
      'on-request': 'Inquire for Availability'

    };

  readonly gallery =
    computed<readonly ResidenceGalleryImage[]>(() => {

      const residence = this.residence();

      if (!residence) {
        return [];
      }

      if (residence.gallery?.length) {
        return residence.gallery;
      }

      if (residence.image) {

        return [{
          id: `${residence.id}-main`,
          src: residence.image,
          alt: residence.name,
          category: 'other'
        }];

      }

      return [];

    });

  readonly relatedResidences = computed(
    () => this.catalogue.residences()
      .filter(
        item => item.id !== this.residenceId()
      )
      .slice(0, 3)
  );

  onFloorPlanError(): void {
    this.floorPlanFailed.set(true);
  }

}

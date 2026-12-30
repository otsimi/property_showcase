import {
  Component,
  computed,
  inject,
  linkedSignal,
  viewChild
} from '@angular/core';

import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import {
  toSignal
} from '@angular/core/rxjs-interop';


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
  ResidenceGalleryImage
} from '../../../core/models/residence-card.model';

import {
  ResidenceGallery
} from '../../../shared/components/residence-gallery/residence-gallery';

import {
  ResidenceCard
} from '../../../shared/components/residence-card/residence-card';

import {
  ImageLightbox
} from '../../../shared/components/image-lightbox/image-lightbox';

import {
  GalleryImage
} from '../../../core/models/gallery-image.model';

import {
  PricingCatalogue
} from '../../../core/services/pricing-catalogue';
import {
  PricingOffer
} from '../../../core/models/pricing.model';
import {
  canEnquire
} from '../../../core/utils/pricing.utils';
import {
  summarizeResidencePricing
} from '../../../core/utils/residence-pricing.utils';
import {
  PricingCard
} from '../../../shared/components/pricing-card/pricing-card';

@Component({
  selector: 'app-residence-detail',
  imports: [
    RouterLink,
    LucideAngularModule,
    ResidenceGallery,
    ResidenceCard,
    PricingCard,
    ImageLightbox
  ],
  templateUrl: './residence-detail.html',
  styleUrl: './residence-detail.scss'
})
export class ResidenceDetail {

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly pricingCatalogue = inject(PricingCatalogue);

  private readonly catalogue =
    inject(ResidenceCatalogue);

  private readonly params = toSignal(
    this.route.paramMap,
    {
      initialValue: this.route.snapshot.paramMap
    }
  );

  readonly lightbox =
  viewChild.required(ImageLightbox);

openGallery(
  images: readonly GalleryImage[],
  index = 0
): void {

  this.lightbox().open(images, index);

}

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

  readonly commercialOffers = computed(() => {
    const residence = this.residence();
    return residence
      ? this.pricingCatalogue.getOffersByResidence(residence.id)
      : [];
  });

  readonly commercialPreview = computed(() =>
    this.commercialOffers().some(offer => offer.isPreview)
  );

  readonly commercialSummary = computed(() => [
    summarizeResidencePricing(this.commercialOffers(), 'sale'),
    summarizeResidencePricing(this.commercialOffers(), 'rent')
  ]);

  onEnquire(offer: PricingOffer): void {
    const currentOffer = this.commercialOffers().find(
      item => item.id === offer.id
    );

    if (!currentOffer || !canEnquire(currentOffer)) {
      return;
    }

    void this.router.navigate(['/inquiries'], {
      queryParams: {
        enquiry: 'pricing',
        offer: currentOffer.id,
        transaction: currentOffer.transactionType,
        residence: currentOffer.residenceId ?? currentOffer.residenceType
      }
    });
  }

  readonly floorPlanFailed = linkedSignal(
    () => {
      this.residenceId();
      return false;
    }
  );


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

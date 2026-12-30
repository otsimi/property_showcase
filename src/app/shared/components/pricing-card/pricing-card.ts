import {
  Component,
  computed,
  input,
  linkedSignal,
  output
} from '@angular/core';

import {
  LucideAngularModule,
  Building2,
  ArrowUpRight,
  ArrowRight,
  BedDouble,
  KeyRound,
  CalendarDays,
  CheckCircle,
  Clock,
  LockKeyhole,
  CircleHelp,
  CircleX
} from 'lucide-angular';

import {
  AvailabilityStatus,
  PricingOffer,
  ResidenceType
} from '../../../core/models/pricing.model';

import {
  TRANSACTION_LABELS,
  PRICING_CONFIG
} from '../../../core/constants/pricing.constants';

import {
  PRICING_PAGE_CONTENT
} from '../../../core/constants/pricing-content.constants';

import {
  DEMO_IMAGES
} from '../../../core/constants/demo-images.constants';

import {
  formatCurrency,
  getAvailabilityLabel,
  canEnquire
} from '../../../core/utils/pricing.utils';

// =============================================
// PREVIEW RESIDENCE IMAGES
// =============================================

const PREVIEW_RESIDENCE_IMAGES:
  Readonly<Record<ResidenceType, string>> = {

    studio: DEMO_IMAGES.residences.studio.cover,

    'one-bedroom':
      DEMO_IMAGES.residences.oneBedroom.cover,

    'two-bedroom':
      DEMO_IMAGES.residences.twoBedroom.cover,

    'three-bedroom':
      DEMO_IMAGES.residences.threeBedroom.cover

  };

// =============================================
// BEDROOM LABELS
// =============================================

const BEDROOM_LABELS:
  Readonly<Record<ResidenceType, string>> = {

    studio: 'Studio',

    'one-bedroom': '1 Bedroom',

    'two-bedroom': '2 Bedrooms',

    'three-bedroom': '3 Bedrooms'

  };

// =============================================
// AVAILABILITY ICONS
// =============================================

const AVAILABILITY_ICONS = {

  available: CheckCircle,

  limited: Clock,

  reserved: LockKeyhole,

  sold: LockKeyhole,

  rented: LockKeyhole,

  'coming-soon': CalendarDays,

  'on-request': CircleHelp,

  unavailable: CircleX

} as const;

// =============================================
// AVAILABILITY TONES
// =============================================

const AVAILABILITY_TONES:
  Readonly<Record<AvailabilityStatus, string>> = {

    available: 'positive',

    limited: 'warning',

    reserved: 'neutral',

    sold: 'closed',

    rented: 'closed',

    'coming-soon': 'upcoming',

    'on-request': 'neutral',

    unavailable: 'closed'

  };

@Component({

  selector: 'app-pricing-card',

  imports: [
    LucideAngularModule
  ],

  templateUrl: './pricing-card.html',

  styleUrl: './pricing-card.scss'

})
export class PricingCard {

  // =============================================
  // INPUTS
  // =============================================

  readonly offer = input.required<PricingOffer>();

  readonly compact = input(false);

  readonly showImage = input(true);

  readonly showDescription = input(true);

  readonly showInventory = input(true);

  readonly showResidenceAction = input(true);

  readonly imageUrl = input<string | null>(null);

  readonly imageAlt = input<string | null>(null);

  // =============================================
  // OUTPUTS
  // =============================================

  readonly enquiryRequested = output<PricingOffer>();

  readonly residenceRequested = output<PricingOffer>();

  // =============================================
  // ICONS
  // =============================================

  readonly Building2 = Building2;

  readonly ArrowUpRight = ArrowUpRight;

  readonly ArrowRight = ArrowRight;

  readonly BedDouble = BedDouble;

  readonly KeyRound = KeyRound;

  readonly CalendarDays = CalendarDays;

  // =============================================
  // TRANSACTION INFORMATION
  // =============================================

  readonly isSale = computed(() =>

    this.offer().transactionType === 'sale'

  );

  readonly transactionLabel = computed(() =>

    TRANSACTION_LABELS[
      this.offer().transactionType
    ]

  );

  readonly transactionIcon = computed(() =>

    this.isSale()

      ? KeyRound

      : CalendarDays

  );

  readonly bedroomLabel = computed(() =>

    BEDROOM_LABELS[
      this.offer().residenceType
    ]

  );

  // =============================================
  // IMAGE MANAGEMENT
  // =============================================

  readonly imageSrc = computed(() => {

    const suppliedImage = this.imageUrl()?.trim();

    if (suppliedImage) {

      return suppliedImage;

    }

    if (this.offer().isPreview) {

      return PREVIEW_RESIDENCE_IMAGES[
        this.offer().residenceType
      ];

    }

    return null;

  });

  readonly resolvedImageAlt = computed(() =>

    this.imageAlt()?.trim() ||

    (

      this.offer().isPreview

        ? `Illustrative interior for ${this.offer().title}`

        : this.offer().title

    )

  );

  readonly imageFailed = linkedSignal(() => {

    this.imageSrc();

    return false;

  });

  readonly hasImage = computed(() =>

    this.showImage() &&

    !!this.imageSrc() &&

    !this.imageFailed()

  );

  // =============================================
  // PRICE INFORMATION
  // =============================================

  readonly isPriceOnRequest = computed(() =>

    this.offer().price.type === 'on-request'

  );

  readonly priceLabel = computed(() => {

    const price = this.offer().price;

    if (price.type === 'on-request') {

      return PRICING_CONFIG.priceOnRequestLabel;

    }

    return formatCurrency(

      price.amount,

      price.currency

    );

  });

  readonly priceEyebrow = computed(() => {

    const price = this.offer().price;

    if (price.type === 'on-request') {

      return 'Pricing';

    }

    if (price.type === 'from') {

      return 'Starting from';

    }

    return this.isSale()

      ? 'Purchase price'

      : 'Monthly rental';

  });

  readonly billingLabel = computed(() => {

    if (this.isPriceOnRequest()) {

      return 'Contact us for pricing details';

    }

    return this.isSale()

      ? 'Purchase price'

      : 'Per month';

  });

  // =============================================
  // AVAILABILITY
  // =============================================

  readonly availabilityStatus = computed(() =>

    this.offer().availability.status

  );

  readonly availabilityLabel = computed(() =>

    getAvailabilityLabel(
      this.availabilityStatus()
    )

  );

  readonly availabilityIcon = computed(() =>

    AVAILABILITY_ICONS[
      this.availabilityStatus()
    ]

  );

  readonly availabilityTone = computed(() =>

    AVAILABILITY_TONES[
      this.availabilityStatus()
    ]

  );

  // =============================================
  // INVENTORY
  // =============================================

  readonly inventoryLabel = computed(() => {

    const offer = this.offer();

    const units = offer.availability.availableUnits;

    if (units === undefined) {

      return 'Contact us for current availability';

    }

    if (units === 0) {

      return offer.isPreview

        ? 'No illustrative units currently available'

        : 'No units currently available';

    }

    const unitLabel = units === 1

      ? 'unit'

      : 'units';

    const previewLabel = offer.isPreview

      ? ' illustrative'

      : '';

    return `${units}${previewLabel} ${unitLabel} available`;

  });

  // =============================================
  // ACTIONS
  // =============================================

  readonly enquiryAllowed = computed(() =>

    canEnquire(this.offer())

  );

  readonly enquiryLabel = computed(() => {

    if (!this.enquiryAllowed()) {

      return this.availabilityLabel();

    }

    if (this.isPriceOnRequest()) {

      return PRICING_PAGE_CONTENT.actions.requestPrice;

    }

    if (this.availabilityStatus() === 'coming-soon') {

      return 'Register Interest';

    }

    if (this.availabilityStatus() === 'on-request') {

      return PRICING_PAGE_CONTENT.actions.checkAvailability;

    }

    return PRICING_PAGE_CONTENT.actions.enquire;

  });

  readonly hasResidenceAction = computed(() =>

    this.showResidenceAction() &&

    !!this.offer().residenceId

  );

  // =============================================
  // EVENT HANDLERS
  // =============================================

  onImageError(): void {

    this.imageFailed.set(true);

  }

  onEnquire(): void {

    if (!this.enquiryAllowed()) {

      return;

    }

    this.enquiryRequested.emit(this.offer());

  }

  onViewResidence(): void {

    if (!this.hasResidenceAction()) {

      return;

    }

    this.residenceRequested.emit(this.offer());

  }

}
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  output
} from '@angular/core';

import {
  LucideAngularModule,
  ShoppingBag,
  GraduationCap,
  Hospital,
  Bus,
  Utensils,
  Trees,
  BriefcaseBusiness,
  Store,
  MapPin,
  ArrowUpRight,
  Clock,
  Car,
  Footprints,
  Bike,
  Route
} from 'lucide-angular';

import {
  LocationCategory,
  PointOfInterest,
  TravelEstimate,
  TravelMode
} from '../../../core/models/location.model';

import {
  LOCATION_CATEGORY_LABELS
} from '../../../core/constants/location.constants';

// =============================================
// CATEGORY ICONS
// =============================================

const CATEGORY_ICONS = {

  shopping: ShoppingBag,

  education: GraduationCap,

  healthcare: Hospital,

  transport: Bus,

  dining: Utensils,

  recreation: Trees,

  business: BriefcaseBusiness,

  'essential-services': Store

} satisfies Record<LocationCategory, unknown>;

// =============================================
// TRAVEL MODE ICONS
// =============================================

const TRAVEL_MODE_ICONS = {

  walking: Footprints,

  driving: Car,

  cycling: Bike,

  'public-transport': Bus

} satisfies Record<TravelMode, unknown>;

// =============================================
// TRAVEL MODE LABELS
// =============================================

const TRAVEL_MODE_LABELS:
  Readonly<Record<TravelMode, string>> = {

  walking: 'Walking',

  driving: 'Driving',

  cycling: 'Cycling',

  'public-transport': 'Public Transport'

};

@Component({

  selector: 'app-neighbourhood-card',

  standalone: true,

  imports: [
    LucideAngularModule
  ],

  templateUrl: './neighbourhood-card.html',

  styleUrl: './neighbourhood-card.scss',

  changeDetection:
    ChangeDetectionStrategy.OnPush

})
export class NeighbourhoodCard {

  // =============================================
  // INPUTS
  // =============================================

  readonly point =
    input.required<PointOfInterest>();

  readonly showHighlights =
    input(true);

  readonly showTravelInformation =
    input(true);

  readonly showMapAction =
    input(true);

  readonly mapAvailable =
    input(false);

    readonly mapMarkerAvailable =
  input(false);

  // =============================================
  // OUTPUTS
  // =============================================

  readonly mapRequested =
    output<PointOfInterest>();

  // =============================================
  // ICONS
  // =============================================

  readonly MapPin = MapPin;

  readonly ArrowUpRight = ArrowUpRight;

  readonly Clock = Clock;

  readonly Route = Route;

  // =============================================
  // CATEGORY
  // =============================================

  readonly categoryLabel = computed(() =>

    LOCATION_CATEGORY_LABELS[
      this.point().category
    ]

  );

  readonly categoryIcon = computed(() =>

    CATEGORY_ICONS[
      this.point().category
    ]

  );

  // =============================================
  // IMAGE STATE
  // =============================================

  readonly imageSrc = computed(() =>

    this.point().image?.trim() || null

  );

  readonly imageFailed = linkedSignal(() => {

    this.imageSrc();

    return false;

  });

  readonly hasImage = computed(() =>

    Boolean(

      this.imageSrc() &&

      !this.imageFailed()

    )

  );

  readonly imageAlt = computed(() =>

    this.point().imageAlt?.trim() ||

    this.point().name

  );

  // =============================================
  // FACILITY HIGHLIGHTS
  // =============================================

  readonly highlights = computed(() =>

    (this.point().highlights ?? [])

      .map(highlight => highlight.trim())

      .filter(highlight => highlight.length > 0)

  );

  readonly hasHighlights = computed(() =>

    this.highlights().length > 0

  );

  // =============================================
  // TRAVEL INFORMATION
  // =============================================

  readonly travelEstimates = computed<
    readonly TravelEstimate[]
  >(() =>

    (this.point().travelEstimates ?? [])

      .filter(estimate =>

        this.isValidMeasurement(
          estimate.distanceKm
        ) ||

        this.isValidMeasurement(
          estimate.durationMinutes
        )

      )

  );

  readonly hasTravelInformation = computed(() =>

    this.travelEstimates().length > 0

  );

  // =============================================
  // FORMATTED ADDRESS
  // =============================================

  readonly formattedAddress = computed(() => {

    const address = this.point().address;

    if (!address) {

      return null;

    }

    const parts = [

      address.street,

      address.neighbourhood,

      address.city,

      address.county,

      address.country

    ]

      .filter(
        (part): part is string =>
          typeof part === 'string'
      )

      .map(part => part.trim())

      .filter(part => part.length > 0);

    const formatted = [
      ...new Set(parts)
    ].join(', ');

    return formatted || null;

  });

  // =============================================
  // COORDINATES
  // =============================================

  readonly hasCoordinates = computed(() => {

    const coordinates =
      this.point().coordinates;

    if (!coordinates) {

      return false;

    }

    const { latitude, longitude } =
      coordinates;

    return (

      Number.isFinite(latitude) &&

      Number.isFinite(longitude) &&

      latitude >= -90 &&

      latitude <= 90 &&

      longitude >= -180 &&

      longitude <= 180

    );

  });

  // =============================================
  // MAP ACTION
  // =============================================

  readonly canShowMap = computed(() =>

  this.showMapAction() &&

  this.mapAvailable() &&

  (

    this.hasCoordinates() ||

    (

      this.point().isPreview === true &&

      this.mapMarkerAvailable()

    )

  )

);

  // =============================================
  // EXTERNAL WEBSITE
  // =============================================

  readonly websiteUrl = computed(() => {

    const value =
      this.point().websiteUrl?.trim();

    if (!value) {

      return null;

    }

    try {

      const url = new URL(value);

      return url.protocol === 'https:' &&

        !url.username &&

        !url.password

        ? url.href

        : null;

    } catch {

      return null;

    }

  });

  // =============================================
  // IMAGE ERROR HANDLING
  // =============================================

  onImageError(): void {

    this.imageFailed.set(true);

  }

  // =============================================
  // MAP EVENT
  // =============================================

  requestMap(): void {

    if (!this.canShowMap()) {

      return;

    }

    this.mapRequested.emit(
      this.point()
    );

  }

  // =============================================
  // TRAVEL MODE HELPERS
  // =============================================

  getTravelModeIcon(
    mode: TravelMode
  ) {

    return TRAVEL_MODE_ICONS[mode];

  }

  getTravelModeLabel(
    mode: TravelMode
  ): string {

    return TRAVEL_MODE_LABELS[mode];

  }

  // =============================================
  // DISTANCE FORMATTING
  // =============================================

  formatDistance(
    distanceKm?: number
  ): string | null {

    if (
      !this.isValidMeasurement(distanceKm)
    ) {

      return null;

    }

    if (distanceKm < 1) {

      return `${Math.round(
        distanceKm * 1000
      )} m`;

    }

    return `${Number(
      distanceKm.toFixed(1)
    )} km`;

  }

  // =============================================
  // DURATION FORMATTING
  // =============================================

  formatDuration(
    durationMinutes?: number
  ): string | null {

    if (
      !this.isValidMeasurement(durationMinutes)
    ) {

      return null;

    }

    const minutes =
      Math.round(durationMinutes);

    if (minutes < 60) {

      return `${minutes} min`;

    }

    const hours =
      Math.floor(minutes / 60);

    const remainingMinutes =
      minutes % 60;

    return remainingMinutes > 0

      ? `${hours} hr ${remainingMinutes} min`

      : `${hours} hr`;

  }

  // =============================================
  // MEASUREMENT VALIDATION
  // =============================================

  private isValidMeasurement(
    value?: number
  ): value is number {

    return (

      typeof value === 'number' &&

      Number.isFinite(value) &&

      value >= 0

    );

  }

}
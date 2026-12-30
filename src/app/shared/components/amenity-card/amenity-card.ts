import {
  Component,
  computed,
  input,
  linkedSignal
} from '@angular/core';

import {
  LucideAngularModule,
  Waves,
  Dumbbell,
  Trees,
  Sofa,
  Car,
  ShieldCheck,
  ArrowUpDown,
  Baby,
  Zap,
  Check,
  Building2
} from 'lucide-angular';

import {
  Amenity
} from '../../../core/models/amenity.model';

import {
  AMENITY_CATEGORY_LABELS
} from '../../../core/constants/amenity.constants';

@Component({
  selector: 'app-amenity-card',

  imports: [
    LucideAngularModule
  ],

  templateUrl: './amenity-card.html',

  styleUrl: './amenity-card.scss'
})
export class AmenityCard {

  // =============================================
  // COMPONENT INPUTS
  // =============================================

  readonly amenity = input.required<Amenity>();

  readonly showHighlights = input(true);

  readonly compact = input(false);

  // =============================================
  // ICONS
  // =============================================

  readonly Check = Check;

  private readonly icons = {

    waves: Waves,

    dumbbell: Dumbbell,

    trees: Trees,

    sofa: Sofa,

    car: Car,

    'shield-check': ShieldCheck,

    'arrow-up-down': ArrowUpDown,

    baby: Baby,

    zap: Zap

  } as const;

  // =============================================
  // AMENITY ICON
  // =============================================

  readonly amenityIcon = computed(() => {

    const iconName = this.amenity().icon;

    return this.icons[
      iconName as keyof typeof this.icons
    ] ?? Building2;

  });

  // =============================================
  // CATEGORY LABEL
  // =============================================

  readonly categoryLabel = computed(() =>

    AMENITY_CATEGORY_LABELS[
      this.amenity().category
    ]

  );

  // =============================================
  // IMAGE CONFIGURATION
  // =============================================

  readonly imageSrc = computed(() =>

    this.amenity().imageUrl?.trim() ?? ''

  );

  readonly imageAlt = computed(() =>

    this.amenity().imageAlt ||
    this.amenity().name

  );

  // =============================================
  // IMAGE ERROR STATE
  // Automatically resets when image URL changes.
  // =============================================

  readonly imageFailed = linkedSignal({

    source: this.imageSrc,

    computation: () => false

  });

  readonly hasImage = computed(() =>

    Boolean(this.imageSrc()) &&
    !this.imageFailed()

  );

  // =============================================
  // AMENITY HIGHLIGHTS
  // =============================================

  readonly highlights = computed(() =>

    this.amenity().highlights ?? []

  );

  readonly visibleHighlights = computed(() =>

    this.compact()
      ? this.highlights().slice(0, 2)
      : this.highlights()

  );

  // =============================================
  // IMAGE ERROR HANDLER
  // =============================================

  onImageError(): void {

    this.imageFailed.set(true);

  }

}
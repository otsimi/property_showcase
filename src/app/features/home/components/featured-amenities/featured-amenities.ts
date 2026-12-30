import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  LucideAngularModule,
  Waves,
  Dumbbell,
  ShieldCheck,
  Car,
  Trees,
  ArrowUpDown,
  ArrowUpRight
} from 'lucide-angular';

import {
  HOMEPAGE_CONTENT,
  PREVIEW_AMENITIES
} from '../../../../core/data/homepage.data';

import {
  PROPERTY_CONFIG
} from '../../../../core/config/property.config';

@Component({
  selector: 'app-featured-amenities',
  imports: [
    RouterLink,
    LucideAngularModule
  ],
  templateUrl: './featured-amenities.html',
  styleUrl: './featured-amenities.scss'
})
export class FeaturedAmenities {

  readonly content = HOMEPAGE_CONTENT.amenities;

  readonly ArrowUpRight = ArrowUpRight;

  readonly previewMode =
    PROPERTY_CONFIG.development.previewMode;

  private readonly icons = {
    waves: Waves,
    dumbbell: Dumbbell,
    'shield-check': ShieldCheck,
    car: Car,
    trees: Trees,
    'arrow-up-down': ArrowUpDown
  } as const;

  readonly amenities = this.previewMode
    ? PREVIEW_AMENITIES.map(item => ({
        ...item,
        icon: this.icons[item.icon]
      }))
    : [];

}

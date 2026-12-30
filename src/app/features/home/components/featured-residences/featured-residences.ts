import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  LucideAngularModule,
  ArrowUpRight
} from 'lucide-angular';

import {
  ResidenceCard
} from '../../../../shared/components/residence-card/residence-card';

import {
  ResidenceCardData
} from '../../../../core/models/residence-card.model';

import {
  HOMEPAGE_CONTENT,
  PREVIEW_RESIDENCES
} from '../../../../core/data/homepage.data';

import {
  PROPERTY_CONFIG
} from '../../../../core/config/property.config';

@Component({
  selector: 'app-featured-residences',
  imports: [
    RouterLink,
    ResidenceCard,
    LucideAngularModule
  ],
  templateUrl: './featured-residences.html',
  styleUrl: './featured-residences.scss'
})
export class FeaturedResidences {

  readonly content = HOMEPAGE_CONTENT.residences;

  readonly ArrowUpRight = ArrowUpRight;

  readonly previewMode =
    PROPERTY_CONFIG.development.previewMode;

  readonly residences: readonly ResidenceCardData[] =
    this.previewMode
      ? PREVIEW_RESIDENCES.map(item => ({
          ...item,
          availability: 'on-request',
          isPreview: true
        }))
      : [];

}

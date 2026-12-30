import {
  Component,
  computed,
  inject
} from '@angular/core';

import { RouterLink } from '@angular/router';

import {
  LucideAngularModule,
  ArrowUpRight
} from 'lucide-angular';

import {
  ResidenceCard
} from '../../../../shared/components/residence-card/residence-card';

import {
  ResidenceCatalogue
} from '../../../../core/services/residence-catalogue';

import {
  HOMEPAGE_CONTENT
} from '../../../../core/data/homepage.data';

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

  private readonly catalogue =
    inject(ResidenceCatalogue);

  readonly content =
    HOMEPAGE_CONTENT.residences;

  readonly ArrowUpRight = ArrowUpRight;

  readonly previewMode =
    this.catalogue.previewMode;

  readonly residences = computed(
    () => this.catalogue.residences().slice(0, 3)
  );

}

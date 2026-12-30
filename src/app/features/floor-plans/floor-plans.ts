import {
  Component,
  computed,
  inject,
  signal,
  viewChild
} from '@angular/core';

import {
  RouterLink
} from '@angular/router';

import {
  LucideAngularModule,
  DraftingCompass,
  ChevronRight,
  ArrowUpRight,
  Maximize,
  Download,
  BedDouble,
  Bath,
  Ruler
} from 'lucide-angular';

import {
  FloorPlanCatalogue
} from '../../core/services/floor-plan-catalogue';

import {
  FloorPlanItem
} from '../../core/models/floor-plan.model';

import {
  ImageLightbox
} from '../../shared/components/image-lightbox/image-lightbox';

@Component({
  selector: 'app-floor-plans',
  imports: [
    RouterLink,
    LucideAngularModule,
    ImageLightbox
  ],
  templateUrl: './floor-plans.html',
  styleUrl: './floor-plans.scss'
})
export class FloorPlans {

  private readonly catalogue =
    inject(FloorPlanCatalogue);

  readonly DraftingCompass = DraftingCompass;
  readonly ChevronRight = ChevronRight;
  readonly ArrowUpRight = ArrowUpRight;
  readonly Maximize = Maximize;
  readonly Download = Download;
  readonly BedDouble = BedDouble;
  readonly Bath = Bath;
  readonly Ruler = Ruler;

  readonly lightbox =
    viewChild.required(ImageLightbox);

  readonly selectedBedrooms =
    signal<number | null>(null);

  readonly bedroomOptions =
    this.catalogue.bedroomOptions;

  readonly totalPlans =
    this.catalogue.totalPlans;

  readonly filteredPlans = computed(
    () => this.catalogue.getPlansByBedrooms(
      this.selectedBedrooms()
    )
  );

  selectBedrooms(
    bedrooms: number | null
  ): void {

    this.selectedBedrooms.set(bedrooms);

  }

  openPlan(plan: FloorPlanItem): void {

    if (!plan.image) {
      return;
    }

    this.lightbox().open([
      {
        id: plan.id,
        src: plan.image,
        alt: plan.title,
        caption: plan.description
      }
    ]);

  }

}

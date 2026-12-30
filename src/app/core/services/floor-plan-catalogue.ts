import {
  Injectable,
  computed,
  signal
} from '@angular/core';

import {
  FloorPlanItem
} from '../models/floor-plan.model';

import {
  PREVIEW_FLOOR_PLANS
} from '../constants/floor-plan.constants';

@Injectable({
  providedIn: 'root'
})
export class FloorPlanCatalogue {

  private readonly plansState =
    signal<readonly FloorPlanItem[]>(
      PREVIEW_FLOOR_PLANS
    );

  readonly plans =
    this.plansState.asReadonly();

  readonly totalPlans = computed(
    () => this.plans().length
  );

  readonly bedroomOptions = computed(() => {

    const bedrooms = this.plans()
      .map(plan => plan.bedrooms)
      .filter(
        (value): value is number =>
          value !== undefined
      );

    return [...new Set(bedrooms)]
      .sort((a, b) => a - b);

  });

  getPlansByBedrooms(
    bedrooms: number | null
  ): readonly FloorPlanItem[] {

    if (bedrooms === null) {
      return this.plans();
    }

    return this.plans().filter(
      plan => plan.bedrooms === bedrooms
    );

  }

  getPlansByResidence(
    residenceId: string
  ): readonly FloorPlanItem[] {

    return this.plans().filter(
      plan => plan.residenceId === residenceId
    );

  }

}

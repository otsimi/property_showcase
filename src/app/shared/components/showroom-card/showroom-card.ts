import {
  Component,
  computed,
  input,
  linkedSignal
} from '@angular/core';

import {
  LucideAngularModule,
  Sofa,
  CookingPot,
  BedDouble,
  Bath,
  Sun,
  Building2,
  Users
} from 'lucide-angular';

import {
  ShowroomItem
} from '../../../core/models/showroom.model';

import {
  SHOWROOM_CATEGORY_LABELS
} from '../../../core/constants/showroom.constants';

@Component({
  selector: 'app-showroom-card',
  imports: [
    LucideAngularModule
  ],
  templateUrl: './showroom-card.html',
  styleUrl: './showroom-card.scss'
})
export class ShowroomCard {

  readonly item = input.required<ShowroomItem>();

  readonly imageSrc = computed(
    () => this.item().image ||
      this.item().images?.[0]?.src ||
      ''
  );

  readonly imageFailed = linkedSignal(
    () => {
      this.imageSrc();
      return false;
    }
  );

  readonly categoryLabel = computed(
    () => SHOWROOM_CATEGORY_LABELS[
      this.item().category
    ]
  );

  readonly categoryIcon = computed(() => {

    switch (this.item().category) {

      case 'living-room':
        return Sofa;

      case 'kitchen':
        return CookingPot;

      case 'bedroom':
        return BedDouble;

      case 'bathroom':
        return Bath;

      case 'balcony':
        return Sun;

      case 'common-area':
        return Users;

      default:
        return Building2;

    }

  });

  onImageError(): void {

    this.imageFailed.set(true);

  }

}

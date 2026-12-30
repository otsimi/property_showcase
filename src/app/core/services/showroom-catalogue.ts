import {
  Injectable,
  computed,
  signal
} from '@angular/core';

import {
  ShowroomItem,
  ShowroomFilter
} from '../models/showroom.model';

import {
  PREVIEW_SHOWROOM_ITEMS
} from '../constants/showroom.constants';

@Injectable({
  providedIn: 'root'
})
export class ShowroomCatalogue {

  private readonly itemsState =
    signal<readonly ShowroomItem[]>(
      PREVIEW_SHOWROOM_ITEMS
    );

  readonly items =
    this.itemsState.asReadonly();

  readonly featuredItems = computed(
    () => this.items().filter(
      item => item.isFeatured
    )
  );

  readonly totalItems = computed(
    () => this.items().length
  );

  readonly previewMode = computed(
    () => this.items().length > 0 &&
      this.items().every(
        item => item.isPreview === true
      )
  );

  getItemById(
    id: string
  ): ShowroomItem | undefined {

    return this.items().find(
      item => item.id === id
    );

  }

  getItemsByCategory(
    category: ShowroomFilter
  ): readonly ShowroomItem[] {

    if (category === 'all') {
      return this.items();
    }

    return this.items().filter(
      item => item.category === category
    );

  }

  getItemsByResidence(
    residenceId: string
  ): readonly ShowroomItem[] {

    return this.items().filter(
      item =>
        item.residenceIds?.includes(residenceId)
    );

  }

}

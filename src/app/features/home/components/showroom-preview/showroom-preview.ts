import {
  Component,
  computed,
  inject,
  signal
} from '@angular/core';

import { RouterLink } from '@angular/router';

import {
  LucideAngularModule,
  Images,
  ArrowUpRight
} from 'lucide-angular';

import {
  HOMEPAGE_CONTENT
} from '../../../../core/data/homepage.data';

import {
  PROPERTY_CONFIG
} from '../../../../core/config/property.config';

import {
  ShowroomCatalogue
} from '../../../../core/services/showroom-catalogue';

@Component({
  selector: 'app-showroom-preview',

  imports: [
    RouterLink,
    LucideAngularModule
  ],

  templateUrl: './showroom-preview.html',

  styleUrl: './showroom-preview.scss'
})
export class ShowroomPreview {

  // =============================================
  // SERVICES
  // =============================================

  private readonly catalogue =
    inject(ShowroomCatalogue);

  // =============================================
  // SECTION CONTENT
  // =============================================

  readonly content = HOMEPAGE_CONTENT.showroom;

  readonly previewMode =
    PROPERTY_CONFIG.development.previewMode;

  // =============================================
  // ICONS
  // =============================================

  readonly Images = Images;

  readonly ArrowUpRight = ArrowUpRight;

  // =============================================
  // FEATURED SHOWROOM GALLERY
  // =============================================

  readonly gallery = computed(() => {

    if (!this.previewMode) {
      return [];
    }

    return this.catalogue.featuredItems()
      .slice(0, 3)
      .map(item => ({

        id: item.id,

        category: item.category,

        title: item.title,

        description: item.description,

        image:
          item.image ||
          item.images?.[0]?.src ||
          ''

      }));

  });

  // =============================================
  // IMAGE ERROR HANDLING
  // =============================================

  readonly failedImages =
    signal<ReadonlySet<string>>(new Set());

  onImageError(id: string): void {

    this.failedImages.update(current => {

      const updated = new Set(current);

      updated.add(id);

      return updated;

    });

  }

}
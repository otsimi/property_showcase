import {
  Component,
  signal
} from '@angular/core';

import { RouterLink } from '@angular/router';

import {
  LucideAngularModule,
  Images,
  ArrowUpRight
} from 'lucide-angular';

import {
  HOMEPAGE_CONTENT,
  PREVIEW_SHOWROOM
} from '../../../../core/data/homepage.data';

import {
  PROPERTY_CONFIG
} from '../../../../core/config/property.config';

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

  readonly content = HOMEPAGE_CONTENT.showroom;

  readonly Images = Images;
  readonly ArrowUpRight = ArrowUpRight;

  readonly previewMode =
    PROPERTY_CONFIG.development.previewMode;

  readonly gallery = this.previewMode
    ? PREVIEW_SHOWROOM
    : [];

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

import {
  Component,
  computed,
  input,
  signal
} from '@angular/core';

import { RouterLink } from '@angular/router';

import {
  LucideAngularModule,
  ArrowUpRight,
  Waves,
  Trees,
  Sofa,
  Dumbbell,
  Car,
  Building2,
  Check
} from 'lucide-angular';

import {
  PROPERTY_CONFIG
} from '../../../core/config/property.config';

import {
  LIFESTYLE_CONTENT,
  PREVIEW_LIFESTYLE_STORIES
} from '../../../core/constants/lifestyle.constants';

@Component({
  selector: 'app-lifestyle-experience',

  imports: [
    RouterLink,
    LucideAngularModule
  ],

  templateUrl: './lifestyle-experience.html',

  styleUrl: './lifestyle-experience.scss'
})
export class LifestyleExperience {

  // =============================================
  // COMPONENT INPUTS
  // =============================================

  readonly featuredOnly = input(false);

  readonly maxStories = input<number | null>(null);

  readonly headingId = input('lifestyle-heading');

  // =============================================
  // SECTION CONTENT
  // =============================================

  readonly content = LIFESTYLE_CONTENT;

  readonly previewMode =
    PROPERTY_CONFIG.development.previewMode;

  // =============================================
  // ICONS
  // =============================================

  readonly ArrowUpRight = ArrowUpRight;

  readonly Check = Check;

  private readonly icons = {

    waves: Waves,

    trees: Trees,

    sofa: Sofa,

    dumbbell: Dumbbell,

    car: Car

  } as const;

  // =============================================
  // LIFESTYLE DATA
  // =============================================

  readonly stories = computed(() => {

    if (!this.previewMode) {

      return [];

    }

    const stories = PREVIEW_LIFESTYLE_STORIES

      .filter(story =>

        !this.featuredOnly() || story.featured

      )

      .sort((a, b) => a.sortOrder - b.sortOrder);

    const limit = this.maxStories();

    return limit === null

      ? stories

      : stories.slice(0, Math.max(0, limit));

  });

  readonly hasStories = computed(() =>

    this.stories().length > 0

  );

  // =============================================
  // IMAGE ERROR STATE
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

  // =============================================
  // ICON RESOLUTION
  // =============================================

  getIcon(iconName: string) {

    return this.icons[
      iconName as keyof typeof this.icons
    ] ?? Building2;

  }

  // =============================================
  // STORY NUMBER
  // =============================================

  formatStoryNumber(index: number): string {

    return String(index + 1).padStart(2, '0');

  }

}
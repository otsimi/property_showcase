import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal
} from '@angular/core';

import {
  RouterLink
} from '@angular/router';

import {
  LucideAngularModule,
  ArrowUpRight,
  ShoppingBag,
  Route,
  Trees,
  GraduationCap,
  HeartPulse,
  Building2,
  Check
} from 'lucide-angular';

import {
  LocationCatalogue
} from '../../../core/services/location-catalogue';

import {
  LocationCategory
} from '../../../core/models/location.model';

import {
  NEIGHBOURHOOD_SECTION_CONTENT,
  PREVIEW_NEIGHBOURHOOD_STORIES,
  CONFIRMED_NEIGHBOURHOOD_STORIES
} from '../../../core/constants/neighbourhood-story.constants';

@Component({

  selector: 'app-neighbourhood-experience',

  standalone: true,

  imports: [

    RouterLink,

    LucideAngularModule

  ],

  templateUrl:
    './neighbourhood-experience.html',

  styleUrl:
    './neighbourhood-experience.scss',

  changeDetection:
    ChangeDetectionStrategy.OnPush

})
export class NeighbourhoodExperience {

  // =============================================
  // CATALOGUE
  // =============================================

  private readonly catalogue =
    inject(LocationCatalogue);

  // =============================================
  // COMPONENT INPUTS
  // =============================================

  readonly featuredOnly =
    input(false);

  readonly maxStories =
    input<number | null>(null);

  readonly headingId =
    input('neighbourhood-experience-heading');

  // =============================================
  // SECTION CONTENT
  // =============================================

  readonly content =
    NEIGHBOURHOOD_SECTION_CONTENT;

  readonly previewMode =
    this.catalogue.previewMode;

  // =============================================
  // ICONS
  // =============================================

  readonly ArrowUpRight = ArrowUpRight;

  readonly Check = Check;

  readonly Building2 = Building2;

  private readonly icons = {

    'shopping-bag': ShoppingBag,

    route: Route,

    trees: Trees,

    'graduation-cap': GraduationCap,

    'heart-pulse': HeartPulse

  } as const;

  // =============================================
  // MARKETING STORIES
  // =============================================

  readonly stories = computed(() => {

    const source = this.previewMode

      ? PREVIEW_NEIGHBOURHOOD_STORIES

      : CONFIRMED_NEIGHBOURHOOD_STORIES;

    const stories = source

      .filter(story =>

        this.previewMode || !story.isPreview

      )

      .filter(story =>

        !this.featuredOnly() || story.featured

      )

      .sort((a, b) =>

        a.sortOrder - b.sortOrder

      );

    const limit = this.maxStories();

    return limit === null

      ? stories

      : stories.slice(0, Math.max(0, limit));

  });

  readonly hasStories =
    computed(() =>

      this.stories().length > 0

    );

  // =============================================
  // IMAGE STATE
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
  // CATEGORY AVAILABILITY
  // =============================================

  hasCategory(
    category: LocationCategory
  ): boolean {

    return (

      this.catalogue.categoryCounts()
        .get(category) ?? 0

    ) > 0;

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

    return String(index + 1)
      .padStart(2, '0');

  }

}
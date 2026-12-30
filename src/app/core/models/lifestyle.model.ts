import { AmenityCategory } from './amenity.model';

// =============================================
// LIFESTYLE STORY
// =============================================

export interface LifestyleStory {

  readonly id: string;

  readonly eyebrow: string;

  readonly heading: string;

  readonly description: string;

  readonly image?: string;

  readonly imageAlt?: string;

  readonly icon: string;

  readonly highlights: readonly string[];

  readonly category: AmenityCategory;

  readonly actionLabel: string;

  readonly featured: boolean;

  readonly sortOrder: number;

  readonly isPreview?: boolean;

}

// =============================================
// LIFESTYLE SECTION CONTENT
// =============================================

export interface LifestyleSectionContent {

  readonly eyebrow: string;

  readonly heading: string;

  readonly description: string;

}
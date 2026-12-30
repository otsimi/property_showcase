import {
    LocationCategory
  } from './location.model';
  
  // =============================================
  // NEIGHBOURHOOD STORY
  // =============================================
  
  export interface NeighbourhoodStory {
  
    readonly id: string;
  
    readonly eyebrow: string;
  
    readonly heading: string;
  
    readonly description: string;
  
    readonly category: LocationCategory;
  
    readonly image?: string;
  
    readonly imageAlt?: string;
  
    readonly icon: string;
  
    readonly highlights: readonly string[];
  
    readonly actionLabel: string;
  
    readonly featured: boolean;
  
    readonly sortOrder: number;
  
    readonly isPreview: boolean;
  
  }
  
  // =============================================
  // SECTION CONTENT
  // =============================================
  
  export interface NeighbourhoodSectionContent {
  
    readonly eyebrow: string;
  
    readonly heading: string;
  
    readonly description: string;
  
    readonly previewDisclosure: string;
  
  }
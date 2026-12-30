import { UnitCategory } from '../constants/property.constants';
import { PropertyMedia } from './media.model';

export interface UnitType {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly category: UnitCategory;

  readonly shortDescription: string;
  readonly description: string;

  readonly bedrooms: number;
  readonly bathrooms: number;
  readonly floorAreaSqm: number;
  readonly parkingSpaces: number;

  readonly hasBalcony: boolean;
  readonly hasServantQuarter: boolean;

  readonly coverImage: string;
  readonly floorPlanUrl?: string;
  readonly gallery: readonly PropertyMedia[];

  readonly features: readonly string[];

  readonly featured: boolean;
  readonly active: boolean;
  readonly sortOrder: number;
}

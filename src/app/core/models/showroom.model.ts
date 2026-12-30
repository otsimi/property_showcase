import { PropertyMedia } from './media.model';

export type ShowroomCategory =
  | 'living-room'
  | 'bedroom'
  | 'kitchen'
  | 'bathroom'
  | 'balcony'
  | 'dining-room'
  | 'exterior'
  | 'common-area';

export interface ShowroomItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly category: ShowroomCategory;

  readonly unitTypeId?: string;
  readonly media: PropertyMedia;

  readonly featured: boolean;
  readonly active: boolean;
  readonly sortOrder: number;
}

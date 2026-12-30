export type ShowroomCategory =
  | 'living-room'
  | 'kitchen'
  | 'bedroom'
  | 'bathroom'
  | 'balcony'
  | 'exterior'
  | 'common-area';

export type ShowroomFilter =
  | 'all'
  | ShowroomCategory;

export interface ShowroomImage {

  readonly id: string;

  readonly src: string;

  readonly alt: string;

  readonly caption?: string;

}

export interface ShowroomItem {

  readonly id: string;

  readonly title: string;

  readonly description: string;

  readonly category: ShowroomCategory;

  readonly image?: string;

  readonly images?: readonly ShowroomImage[];

  readonly residenceIds?: readonly string[];

  readonly virtualTourUrl?: string;

  readonly isFeatured?: boolean;

  readonly isPreview?: boolean;

}

export interface ShowroomCategoryOption {

  readonly value: ShowroomFilter;

  readonly label: string;

}

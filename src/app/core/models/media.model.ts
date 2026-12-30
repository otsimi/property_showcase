export interface PropertyMedia {
    readonly id: string;
    readonly type: 'image' | 'video' | 'virtual-tour';
    readonly url: string;
    readonly thumbnailUrl?: string;
    readonly alt: string;
    readonly caption?: string;
    readonly sortOrder: number;
  }
  
export interface FloorPlanItem {

    readonly id: string;
  
    readonly residenceId?: string;
  
    readonly title: string;
  
    readonly description: string;
  
    readonly bedrooms?: number;
  
    readonly bathrooms?: number;
  
    readonly areaSqm?: number;
  
    readonly image?: string;
  
    readonly documentUrl?: string;
  
    readonly isPreview?: boolean;
  
  }
  
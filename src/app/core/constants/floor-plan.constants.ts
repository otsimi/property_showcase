import {
    FloorPlanItem
  } from '../models/floor-plan.model';
  
  import {
    createFloorPlanImage
  } from '../utils/floor-plan-image';
  
  // =========================================
  // FLOOR PLAN COLOURS
  // =========================================
  
  const ROOM_COLORS = {
  
    living: '#F4EBDD',
  
    bedroom: '#E8DFD0',
  
    kitchen: '#E5E9DA',
  
    bathroom: '#DFE9E4',
  
    balcony: '#D5E4D6',
  
    hallway: '#F1EFE7',
  
    utility: '#E5E3DE'
  
  } as const;
  
  // =========================================
  // DEMONSTRATION FLOOR PLANS
  // =========================================
  
  export const PREVIEW_FLOOR_PLANS:
    readonly FloorPlanItem[] = [
  
      // =====================================
      // STUDIO RESIDENCE
      // =====================================
  
      {
        id: 'studio-floor-plan',
  
        title: 'Studio Residence',
  
        description:
          'An illustrative open-plan residence concept designed around efficient use of space and everyday convenience.',
  
        bedrooms: 0,
  
        bathrooms: 1,
  
        image: createFloorPlanImage(
          'Studio Residence',
          [
  
            {
              name: 'Living / Sleeping',
              x: 0,
              y: 0,
              width: 400,
              height: 360,
              fill: ROOM_COLORS.living
            },
  
            {
              name: 'Kitchen',
              x: 400,
              y: 0,
              width: 200,
              height: 200,
              fill: ROOM_COLORS.kitchen
            },
  
            {
              name: 'Bathroom',
              x: 400,
              y: 200,
              width: 200,
              height: 160,
              fill: ROOM_COLORS.bathroom
            },
  
            {
              name: 'Balcony',
              x: 0,
              y: 360,
              width: 600,
              height: 100,
              fill: ROOM_COLORS.balcony
            }
  
          ]
        ),
  
        isPreview: true
  
      },
  
      // =====================================
      // ONE BEDROOM RESIDENCE
      // =====================================
  
      {
        id: 'one-bedroom-floor-plan',

        residenceId: 'one-bedroom',
  
        title: 'One Bedroom Residence',
  
        description:
          'An illustrative residence layout featuring a separate bedroom and dedicated living, dining and kitchen spaces.',
  
        bedrooms: 1,
  
        bathrooms: 1,
  
        image: createFloorPlanImage(
          'One Bedroom Residence',
          [
  
            {
              name: 'Bedroom',
              x: 0,
              y: 0,
              width: 300,
              height: 220,
              fill: ROOM_COLORS.bedroom
            },
  
            {
              name: 'Kitchen',
              x: 300,
              y: 0,
              width: 300,
              height: 140,
              fill: ROOM_COLORS.kitchen
            },
  
            {
              name: 'Bathroom',
              x: 300,
              y: 140,
              width: 180,
              height: 80,
              fill: ROOM_COLORS.bathroom
            },
  
            {
              name: 'Entry',
              x: 480,
              y: 140,
              width: 120,
              height: 80,
              fill: ROOM_COLORS.hallway
            },
  
            {
              name: 'Living & Dining',
              x: 0,
              y: 220,
              width: 600,
              height: 160,
              fill: ROOM_COLORS.living
            },
  
            {
              name: 'Balcony',
              x: 0,
              y: 380,
              width: 600,
              height: 80,
              fill: ROOM_COLORS.balcony
            }
  
          ]
        ),
  
        isPreview: true
  
      },
  
      // =====================================
      // TWO BEDROOM RESIDENCE
      // =====================================
  
      {
        id: 'two-bedroom-floor-plan',

        residenceId: 'two-bedroom',
  
        title: 'Two Bedroom Residence',
  
        description:
          'An illustrative family-oriented layout combining two private bedrooms with generous shared living and dining spaces.',
  
        bedrooms: 2,
  
        bathrooms: 2,
  
        image: createFloorPlanImage(
          'Two Bedroom Residence',
          [
  
            {
              name: 'Primary Bedroom',
              x: 0,
              y: 0,
              width: 300,
              height: 180,
              fill: ROOM_COLORS.bedroom
            },
  
            {
              name: 'Bedroom 2',
              x: 300,
              y: 0,
              width: 300,
              height: 180,
              fill: ROOM_COLORS.bedroom
            },
  
            {
              name: 'Bathroom 1',
              x: 0,
              y: 180,
              width: 150,
              height: 100,
              fill: ROOM_COLORS.bathroom
            },
  
            {
              name: 'Hallway',
              x: 150,
              y: 180,
              width: 300,
              height: 100,
              fill: ROOM_COLORS.hallway
            },
  
            {
              name: 'Bathroom 2',
              x: 450,
              y: 180,
              width: 150,
              height: 100,
              fill: ROOM_COLORS.bathroom
            },
  
            {
              name: 'Kitchen',
              x: 0,
              y: 280,
              width: 200,
              height: 180,
              fill: ROOM_COLORS.kitchen
            },
  
            {
              name: 'Living & Dining',
              x: 200,
              y: 280,
              width: 400,
              height: 120,
              fill: ROOM_COLORS.living
            },
  
            {
              name: 'Balcony',
              x: 200,
              y: 400,
              width: 400,
              height: 60,
              fill: ROOM_COLORS.balcony
            }
  
          ]
        ),
  
        isPreview: true
  
      },
  
      // =====================================
      // THREE BEDROOM RESIDENCE
      // =====================================
  
      {
        id: 'three-bedroom-floor-plan',

        residenceId: 'three-bedroom',
  
        title: 'Three Bedroom Residence',
  
        description:
          'An illustrative spacious residence concept offering three bedrooms, shared family spaces and dedicated utility areas.',
  
        bedrooms: 3,
  
        bathrooms: 2,
  
        image: createFloorPlanImage(
          'Three Bedroom Residence',
          [
  
            {
              name: 'Primary Bedroom',
              x: 0,
              y: 0,
              width: 220,
              height: 180,
              fill: ROOM_COLORS.bedroom
            },
  
            {
              name: 'Bedroom 2',
              x: 220,
              y: 0,
              width: 190,
              height: 180,
              fill: ROOM_COLORS.bedroom
            },
  
            {
              name: 'Bedroom 3',
              x: 410,
              y: 0,
              width: 190,
              height: 180,
              fill: ROOM_COLORS.bedroom
            },
  
            {
              name: 'Bathroom 1',
              x: 0,
              y: 180,
              width: 130,
              height: 100,
              fill: ROOM_COLORS.bathroom
            },
  
            {
              name: 'Hallway',
              x: 130,
              y: 180,
              width: 340,
              height: 100,
              fill: ROOM_COLORS.hallway
            },
  
            {
              name: 'Bathroom 2',
              x: 470,
              y: 180,
              width: 130,
              height: 100,
              fill: ROOM_COLORS.bathroom
            },
  
            {
              name: 'Kitchen',
              x: 0,
              y: 280,
              width: 200,
              height: 120,
              fill: ROOM_COLORS.kitchen
            },
  
            {
              name: 'Utility',
              x: 0,
              y: 400,
              width: 200,
              height: 60,
              fill: ROOM_COLORS.utility
            },
  
            {
              name: 'Living & Dining',
              x: 200,
              y: 280,
              width: 400,
              height: 120,
              fill: ROOM_COLORS.living
            },
  
            {
              name: 'Balcony',
              x: 200,
              y: 400,
              width: 400,
              height: 60,
              fill: ROOM_COLORS.balcony
            }
  
          ]
        ),
  
        isPreview: true
  
      }
  
    ];
  
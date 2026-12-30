
/**
 * Demonstration property imagery.
 *
 * These images are illustrative and do not
 * represent the actual property development.
 */

const UNSPLASH_BASE_URL =
  'https://images.unsplash.com';

export function unsplashImage(
  photoId: string,
  width = 1600,
  quality = 85
): string {

  return `${UNSPLASH_BASE_URL}/${photoId}` +
    `?w=${width}&q=${quality}&fit=crop&auto=format`;

}

export const DEMO_IMAGES = {


// =========================================
// PROPERTY MARKETING IMAGES
// =========================================

property: {

    hero: unsplashImage(
      'photo-1460317442991-0ec209397118',
      2400,
      90
    ),
  
    introduction: unsplashImage(
      'photo-1600585154340-be6161a56a0c',
      1400
    ),
  
    architecture: unsplashImage(
      'photo-1460317442991-0ec209397118',
      1600
    ),
  
    lifestyle: unsplashImage(
      'photo-1600210492486-724fe5c67fb0',
      1600
    )
  
  },
  
  // =========================================
  // RESIDENCE COLLECTION
  // =========================================
  
  residences: {
  
    studio: {
  
      cover: unsplashImage(
        'photo-1600210492493-0946911123ea',
        1000
      ),
  
      livingRoom: unsplashImage(
        'photo-1600210492493-0946911123ea'
      ),
  
      kitchen: unsplashImage(
        'photo-1556911220-bff31c812dba'
      ),
  
      bathroom: unsplashImage(
        'photo-1620626011761-996317b8d101'
      )
  
    },
  
    oneBedroom: {
  
      cover: unsplashImage(
        'photo-1600210492486-724fe5c67fb0',
        1000
      ),
  
      livingRoom: unsplashImage(
        'photo-1600210492486-724fe5c67fb0'
      ),
  
      bedroom: unsplashImage(
        'photo-1616594039964-ae9021a400a0'
      ),
  
      kitchen: unsplashImage(
        'photo-1556911220-bff31c812dba'
      ),
  
      bathroom: unsplashImage(
        'photo-1620626011761-996317b8d101'
      )
  
    },
  
    twoBedroom: {
  
      cover: unsplashImage(
        'photo-1600607687939-ce8a6c25118c',
        1000
      ),
  
      livingRoom: unsplashImage(
        'photo-1600607687939-ce8a6c25118c'
      ),
  
      primaryBedroom: unsplashImage(
        'photo-1615874959474-d609969a20ed'
      ),
  
      secondaryBedroom: unsplashImage(
        'photo-1505693416388-ac5ce068fe85'
      ),
  
      kitchen: unsplashImage(
        'photo-1556912172-45b7abe8b7e1'
      ),
  
      bathroom: unsplashImage(
        'photo-1584622650111-993a426fbf0a'
      )
  
    },
  
    threeBedroom: {
  
      cover: unsplashImage(
        'photo-1600210492493-0946911123ea',
        1000
      ),
  
      livingRoom: unsplashImage(
        'photo-1600210492493-0946911123ea'
      ),
  
      primaryBedroom: unsplashImage(
        'photo-1616594039964-ae9021a400a0'
      ),
  
      secondaryBedroom: unsplashImage(
        'photo-1615874959474-d609969a20ed'
      ),
  
      thirdBedroom: unsplashImage(
        'photo-1505693416388-ac5ce068fe85'
      ),
  
      kitchen: unsplashImage(
        'photo-1556912172-45b7abe8b7e1'
      ),
  
      bathroom: unsplashImage(
        'photo-1584622650111-993a426fbf0a'
      )
  
    }
  
  },
  

  // =========================================
  // LIVING ROOMS
  // =========================================

  livingRoom: {

    primary: unsplashImage(
      'photo-1600210492486-724fe5c67fb0'
    ),

    secondary: unsplashImage(
      'photo-1600607687939-ce8a6c25118c'
    ),

    tertiary: unsplashImage(
      'photo-1600210492493-0946911123ea'
    )

  },

  // =========================================
  // KITCHENS
  // =========================================

  kitchen: {

    primary: unsplashImage(
      'photo-1556911220-bff31c812dba'
    ),

    secondary: unsplashImage(
      'photo-1556912172-45b7abe8b7e1'
    ),

    tertiary: unsplashImage(
      'photo-1600585154340-be6161a56a0c'
    )

  },

  // =========================================
  // BEDROOMS
  // =========================================

  bedroom: {

    primary: unsplashImage(
      'photo-1616594039964-ae9021a400a0'
    ),

    secondary: unsplashImage(
      'photo-1615874959474-d609969a20ed'
    ),

    tertiary: unsplashImage(
      'photo-1505693416388-ac5ce068fe85'
    )

  },

  // =========================================
  // BATHROOMS
  // =========================================

  bathroom: {

    primary: unsplashImage(
      'photo-1620626011761-996317b8d101'
    ),

    secondary: unsplashImage(
      'photo-1584622650111-993a426fbf0a'
    )

  },

  // =========================================
  // BALCONIES / OUTDOOR LIVING
  // =========================================

  balcony: {

    primary: unsplashImage(
      'photo-1600607687920-4e2a09cf159d'
    ),

    secondary: unsplashImage(
      'photo-1600566753086-00f18fb6b3ea'
    )

  },

  // =========================================
  // PROPERTY EXTERIOR
  // =========================================

  exterior: {

    primary: unsplashImage(
      'photo-1600607687939-ce8a6c25118c'
    ),

    secondary: unsplashImage(
      'photo-1460317442991-0ec209397118'
    ),

    tertiary: unsplashImage(
      'photo-1600585154340-be6161a56a0c'
    )

  },

  // =========================================
  // COMMON AREAS
  // =========================================

  commonArea: {

    primary: unsplashImage(
      'photo-1600210492493-0946911123ea'
    ),

    secondary: unsplashImage(
      'photo-1600607687920-4e2a09cf159d'
    ),

    tertiary: unsplashImage(
      'photo-1600210492486-724fe5c67fb0'
    )

  },

  location: {

    hero: unsplashImage(
      'photo-1486406146926-c627a92ad1ab',
      2400,
      85
    ),
  
    neighbourhood: unsplashImage(
      'photo-1449824913935-59a10b8d2000',
      1600,
      85
    ),
  
    shopping: unsplashImage(
      'photo-1519567241046-7f570eee3ce6',
      1000,
      80
    ),
  
    education: unsplashImage(
      'photo-1503676260728-1c00da094a0b',
      1000,
      80
    ),
  
    healthcare: unsplashImage(
      'photo-1519494026892-80bbd2d6fd0d',
      1000,
      80
    ),
  
    transport: unsplashImage(
      'photo-1544620347-c4fd4a3d5957',
      1000,
      80
    ),
  
    dining: unsplashImage(
      'photo-1517248135467-4c7edcad34c4',
      1000,
      80
    ),
  
    recreation: unsplashImage(
      'photo-1519331379826-f10be5486c6f',
      1000,
      80
    ),
  
    business: unsplashImage(
      'photo-1497366754035-f200968a6e72',
      1000,
      80
    ),
  
    essentialServices: unsplashImage(
      'photo-1542838132-92c53300491e',
      1000,
      80
    )

    
  
  },


  // =========================================
  // AMENITIES — PHASE 7 PREPARATION
  // =========================================

  amenities: {

    swimmingPool: unsplashImage(
      'photo-1576013551627-0cc20b96c2a7'
    ),

    gym: unsplashImage(
      'photo-1534438327276-14e5300c3a48'
    ),

    garden: unsplashImage(
      'photo-1585320806297-9794b3e4eeae'
    ),

    lounge: unsplashImage(
      'photo-1600210492486-724fe5c67fb0'
    ),

    parking: unsplashImage(
      'photo-1506521781263-d8722f1890a5'
    )

  },

  neighbourhoodMarketing: {

    shopping: unsplashImage(
      'photo-1519567241046-7f570eee3ce6',
      1200
    ),
  
    connectivity: unsplashImage(
      'photo-1519501025264-65ba15a82390',
      1200
    ),
  
    recreation: unsplashImage(
      'photo-1519331379826-f10be5486c6f',
      1200
    ),
  
    education: unsplashImage(
      'photo-1523050854058-8df90110c9f1',
      1200
    ),
  
    healthcare: unsplashImage(
      'photo-1519494026892-80bbd2d6fd0d',
      1200
    )
  
  },
  

} as const;


import { contactInquiryGuard } from './core/guards/contact-inquiry.guard';
import { Routes } from '@angular/router';
import { isDevMode } from '@angular/core';

export const routes: Routes = [

  {
    path: '',
    pathMatch: 'full',
    title: 'Property Showcase | Exceptional Residences',
    loadComponent: () =>
      import('./features/home/home').then(m => m.Home)
  },

  {
    path: 'about',
    title: 'About the Development | Property Showcase',
    loadComponent: () =>
      import('./features/about/about').then(m => m.About)
  },

  
{
  path: 'residences',
  pathMatch: 'full',
  loadComponent: () =>
    import('./features/residences/residences')
      .then(m => m.Residences),
  title: 'Residences | Property Showcase'
},

{
  path: 'residences/compare',
  loadComponent: () =>
    import(
      './features/residences/residence-comparison/residence-comparison'
    ).then(m => m.ResidenceComparison),
  title: 'Compare Residences | Property Showcase'
},

{
  path: 'residences/:id',
  loadComponent: () =>
    import(
      './features/residences/residence-detail/residence-detail'
    ).then(m => m.ResidenceDetail),
  title: 'Residence Details | Property Showcase'
},
  {
    path: 'residences/:slug',
    title: 'Apartment Details | Property Showcase',
    loadComponent: () =>
      import('./features/unit-details/unit-details')
        .then(m => m.UnitDetails)
  },

  {
    path: 'showroom',
    title: 'Digital Showroom | Property Showcase',
    loadComponent: () =>
      import('./features/showroom/showroom')
        .then(m => m.Showroom)
  },

  {
    path: 'amenities',
    title: 'Property Amenities | Property Showcase',
    loadComponent: () =>
      import('./features/amenities/amenities')
        .then(m => m.Amenities)
  },

  {
    path: 'location',
    title: 'Location | Property Showcase',
    loadComponent: () =>
      import('./features/location/location')
        .then(m => m.Location)
  },

  {
    path: 'location-preview',
  
    title:
      'Neighbourhood Card Development Preview',
  
    loadComponent: () =>
      import(
        './features/location/location-preview/location-preview'
      ).then(
        m => m.LocationPreview
      )
  },

  {

    path: 'pricing',
  
    loadComponent: () =>
  
      import('./features/pricing/pricing')
  
        .then(component => component.Pricing),
  
    title: 'Pricing & Availability | Property Showcase'
  
  },

  ...(isDevMode()

  ? [

      {

        path: 'pricing-preview',

        loadComponent: () =>

          import(

            './features/pricing-preview/pricing-preview'

          ).then(m => m.PricingPreview),

        title: 'Pricing Card Preview'

      }

    ]

  : []

),

  {
    path: 'inquiries',
    title: 'Check Availability | Property Showcase',
    loadComponent: () =>
      import('./features/inquiries/inquiries')
        .then(m => m.Inquiries)
  },

  {
    path: 'book-viewing',
    title: 'Book a Viewing | Property Showcase',
    loadComponent: () =>
      import('./features/book-viewing/book-viewing')
        .then(m => m.BookViewing)
  },

  {
    path: 'contact',
    canActivate: [contactInquiryGuard],
    runGuardsAndResolvers: 'paramsOrQueryParamsChange',
    title: 'Contact Us | Property Showcase',
    loadComponent: () =>
      import('./features/contact/contact')
        .then(m => m.Contact)
  },

  {
    path: 'floor-plans',
    loadComponent: () =>
      import('./features/floor-plans/floor-plans')
        .then(m => m.FloorPlans),
    title: 'Architectural Floor Plans | Property Showcase'
  },

  {
    path: '**',
    title: 'Page Not Found | Property Showcase',
    loadComponent: () =>
      import('./features/not-found/not-found')
        .then(m => m.NotFound)
  }

];

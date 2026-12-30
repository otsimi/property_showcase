import {
  RenderMode,
  ServerRoute
} from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [

  {
    path: 'residences/:slug',
    renderMode: RenderMode.Server
  },

  {
    path: 'residences',
    renderMode: RenderMode.Server
  },

  {
    path: 'pricing',
    renderMode: RenderMode.Server
  },

  {
    path: 'inquiries',
    renderMode: RenderMode.Client
  },

  {
    path: 'book-viewing',
    renderMode: RenderMode.Client
  },

  {
    path: 'residences/compare',
    renderMode: RenderMode.Server
  },
  {
    path: 'residences/:id',
    renderMode: RenderMode.Server
  },

  {
    path: '**',
    renderMode: RenderMode.Prerender
  }

];

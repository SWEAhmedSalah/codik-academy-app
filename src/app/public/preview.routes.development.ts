import { Routes } from '@angular/router';
import { previewContent, Resource } from './home/content';
const example: Resource = {
  label: ['Video course', 'دورة فيديو'],
  title: ['Service design workshop', 'ورشة تصميم الخدمات'],
  kind: 'video',
  access: 'premium',
  image: '/codik/index.svg',
  action: 'preview',
};
export const previewRoutes: Routes = [
  {
    path: 'design-system',
    loadComponent: () => import('./showcase').then((c) => c.Showcase),
  },

  {
    path: 'homepage-preview',
    providers: [{ provide: previewContent, useValue: [example] }],
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },
];

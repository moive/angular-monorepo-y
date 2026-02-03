import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    redirectTo: 'app',
    pathMatch: 'full',
  },
  {
    path: 'app',
    loadChildren: () =>
      import('./core-store/store.routes').then((m) => m.storeRoutes),
  },
  {
    path: '**',
    loadComponent: () =>
      import('@angular-monorepo-y/notFound').then((m) => m.NotFound),
  },
];

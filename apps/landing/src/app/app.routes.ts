import { Route } from '@angular/router';
import { Layout } from './layout/layout';
import { layoutRoutes } from './layout/layout.routes';

export const appRoutes: Route[] = [
  {
    path: '',
    component: Layout,
    children: layoutRoutes,
  },
];

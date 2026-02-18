import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./feature/cards/app.routes').then((x) => x.routes),
  },
];

import { Routes } from '@angular/router';
import { WordsComponent } from './words';
import { AddWordComponent } from './add-word';

export const routes: Routes = [
  {
    path: '',
    component: WordsComponent,
  },
  {
    path: 'add-word',
    component: AddWordComponent,
  },
];

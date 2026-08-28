import { Routes } from '@angular/router';
import { ItemList } from './items/item-list';

export const routes: Routes = [
  { path: '', component: ItemList },
  { path: '**', redirectTo: '' }
];

import { Routes } from '@angular/router';
import { ApiCheck } from './pages/api-check/api-check';
import { Products } from './pages/products/products';

export const routes: Routes = [
  { path: 'api-check', component: ApiCheck },
  { path: 'products', component: Products },
];

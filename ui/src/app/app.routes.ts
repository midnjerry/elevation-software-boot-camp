import { Routes } from '@angular/router';
import { ApiCheck } from './pages/api-check/api-check';
import { ProductDetail } from './pages/product-detail/product-detail';
import { Products } from './pages/products/products';

export const routes: Routes = [
  { path: 'api-check', component: ApiCheck },
  { path: 'products', component: Products },
  { path: 'products/:id', component: ProductDetail },
];

import { Routes } from '@angular/router';
import { AdminProductEdit } from './pages/admin-product-edit/admin-product-edit';
import { AdminProductNew } from './pages/admin-product-new/admin-product-new';
import { AdminProducts } from './pages/admin-products/admin-products';
import { ApiCheck } from './pages/api-check/api-check';
import { Cart } from './pages/cart/cart';
import { Checkout } from './pages/checkout/checkout';
import { OrderConfirmation } from './pages/order-confirmation/order-confirmation';
import { ProductDetail } from './pages/product-detail/product-detail';
import { Products } from './pages/products/products';

export const routes: Routes = [
  { path: 'api-check', component: ApiCheck },
  { path: 'products', component: Products },
  { path: 'products/:id', component: ProductDetail },
  { path: 'cart', component: Cart },
  { path: 'checkout', component: Checkout },
  { path: 'orders/:id', component: OrderConfirmation },
  { path: 'admin/products', component: AdminProducts },
  // "new" must come before ":id" or it would be read as a product id.
  { path: 'admin/products/new', component: AdminProductNew },
  { path: 'admin/products/:id', component: AdminProductEdit },
];

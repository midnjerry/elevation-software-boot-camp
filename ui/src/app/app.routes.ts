import { Routes } from '@angular/router';
import { adminGuard, signedInGuard } from './guards/auth-guards';
import { Account } from './pages/account/account';
import { Admin } from './pages/admin/admin';
import { AdminProductEdit } from './pages/admin-product-edit/admin-product-edit';
import { AdminProductNew } from './pages/admin-product-new/admin-product-new';
import { AdminProducts } from './pages/admin-products/admin-products';
import { ApiCheck } from './pages/api-check/api-check';
import { Cart } from './pages/cart/cart';
import { Checkout } from './pages/checkout/checkout';
import { Login } from './pages/login/login';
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
  { path: 'login', component: Login },
  { path: 'account', component: Account, canActivate: [signedInGuard] },
  // Any signed-in user may open /admin: a shopper sees that the panel is only for admins.
  { path: 'admin', component: Admin, canActivate: [signedInGuard] },
  { path: 'admin/products', component: AdminProducts, canActivate: [adminGuard] },
  // "new" must come before ":id" or it would be read as a product id.
  { path: 'admin/products/new', component: AdminProductNew, canActivate: [adminGuard] },
  { path: 'admin/products/:id', component: AdminProductEdit, canActivate: [adminGuard] },
];

import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { CartState } from '../../services/cart-state';

@Component({
  selector: 'app-store-header',
  imports: [RouterLink],
  templateUrl: './store-header.html',
})
export class StoreHeader {
  protected readonly auth = inject(Auth);
  protected readonly cart = inject(CartState);
}

import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartState } from '../../services/cart-state';

@Component({
  selector: 'app-store-header',
  imports: [RouterLink],
  templateUrl: './store-header.html',
  styleUrl: './store-header.css',
})
export class StoreHeader {
  protected readonly cart = inject(CartState);
}

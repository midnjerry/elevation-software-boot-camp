import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { StoreHeader } from '../../components/store-header/store-header';
import { CartItem, CartState, lineTotal } from '../../services/cart-state';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, RouterLink, StoreHeader],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  private readonly router = inject(Router);
  protected readonly cart = inject(CartState);
  protected readonly lineTotal = lineTotal;

  protected onQuantityChange(item: CartItem, input: HTMLInputElement): void {
    input.value = String(this.cart.setQuantity(item.productId, Number(input.value)));
  }

  protected checkout(): void {
    this.router.navigateByUrl('/checkout');
  }
}

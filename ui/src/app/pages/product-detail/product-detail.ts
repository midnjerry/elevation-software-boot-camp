import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StoreHeader } from '../../components/store-header/store-header';
import { API_UNREACHABLE_MESSAGE } from '../../services/api';
import { CartState } from '../../services/cart-state';
import { Product, ProductApi } from '../../services/product-api';
import { clampQuantity } from '../../services/quantity';

type LoadState = 'loading' | 'loaded' | 'not-found' | 'error';

@Component({
  selector: 'app-product-detail',
  imports: [CurrencyPipe, RouterLink, StoreHeader],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly productApi = inject(ProductApi);
  private readonly cart = inject(CartState);

  protected readonly product = signal<Product | null>(null);
  protected readonly state = signal<LoadState>('loading');
  protected readonly errorMessage = signal('');
  protected readonly quantity = signal(1);
  protected readonly added = signal(false);

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.productApi.getProduct(id).subscribe({
      next: (product) => {
        this.product.set(product);
        this.state.set('loaded');
      },
      error: (error: HttpErrorResponse) => {
        if (error.status === 404) {
          this.state.set('not-found');
          return;
        }
        this.errorMessage.set(
          error.status === 0 ? API_UNREACHABLE_MESSAGE : 'The product could not be loaded.',
        );
        this.state.set('error');
      },
    });
  }

  protected onQuantityChange(input: HTMLInputElement): void {
    this.quantity.set(clampQuantity(Number(input.value), this.product()?.stock ?? 1));
    input.value = String(this.quantity());
  }

  protected addToCart(product: Product): void {
    this.cart.add(product, this.quantity());
    this.added.set(true);
  }
}

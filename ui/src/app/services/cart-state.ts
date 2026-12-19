import { computed, Injectable, signal } from '@angular/core';
import { Product } from './product-api';
import { clampQuantity } from './quantity';

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  imageUrl: string;
  stock: number;
  quantity: number;
}

export function lineTotal(item: CartItem): number {
  return item.price * item.quantity;
}

/** The shopper's cart. It lives in the UI until checkout places an order. */
@Injectable({ providedIn: 'root' })
export class CartState {
  private readonly cartItems = signal<CartItem[]>([]);

  readonly items = this.cartItems.asReadonly();
  readonly count = computed(() => this.items().length);
  readonly total = computed(
    () => Math.round(this.items().reduce((sum, item) => sum + lineTotal(item), 0) * 100) / 100,
  );

  add(product: Product, quantity: number): void {
    const existing = this.items().find((item) => item.productId === product.id);
    if (existing) {
      this.setQuantity(product.id, existing.quantity + quantity);
      return;
    }

    this.cartItems.update((items) => [
      ...items,
      {
        productId: product.id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        stock: product.stock,
        quantity: clampQuantity(quantity, product.stock),
      },
    ]);
  }

  /** Changes a quantity, kept between 1 and stock, and returns the quantity the cart kept. */
  setQuantity(productId: number, quantity: number): number {
    let kept = 1;
    this.cartItems.update((items) =>
      items.map((item) => {
        if (item.productId !== productId) {
          return item;
        }
        kept = clampQuantity(quantity, item.stock);
        return { ...item, quantity: kept };
      }),
    );
    return kept;
  }

  remove(productId: number): void {
    this.cartItems.update((items) => items.filter((item) => item.productId !== productId));
  }

  clear(): void {
    this.cartItems.set([]);
  }
}

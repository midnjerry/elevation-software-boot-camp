import { computed, inject, Injectable, signal } from '@angular/core';
import { catchError, concatMap, map, Observable, of, Subject, tap } from 'rxjs';
import { Auth } from './auth';
import { CartApi } from './cart-api';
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

/**
 * The cart the pages show. A guest's cart lives only here. Once someone signs in, every change is
 * also saved to their cart on the API.
 */
@Injectable({ providedIn: 'root' })
export class CartState {
  private readonly auth = inject(Auth);
  private readonly cartApi = inject(CartApi);
  private readonly cartItems = signal<CartItem[]>([]);
  private readonly lastSaveFailed = signal(false);
  private readonly saves = new Subject<CartItem[]>();

  readonly items = this.cartItems.asReadonly();
  readonly saveFailed = this.lastSaveFailed.asReadonly();
  readonly count = computed(() => this.items().length);
  readonly total = computed(
    () => Math.round(this.items().reduce((sum, item) => sum + lineTotal(item), 0) * 100) / 100,
  );

  constructor() {
    // One save at a time, in order, so the API always ends up with the latest cart.
    this.saves
      .pipe(
        concatMap((items) =>
          this.cartApi.saveCart(items).pipe(
            map(() => false),
            catchError(() => of(true)),
          ),
        ),
      )
      .subscribe((failed) => this.lastSaveFailed.set(failed));
  }

  add(product: Product, quantity: number): void {
    const existing = this.items().find((item) => item.productId === product.id);
    if (existing) {
      this.setQuantity(product.id, existing.quantity + quantity);
      return;
    }

    this.change((items) => [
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
    this.change((items) =>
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
    this.change((items) => items.filter((item) => item.productId !== productId));
  }

  clear(): void {
    this.change(() => []);
  }

  /** After login: the guest cart joins the user's saved cart, and the result is shown. */
  mergeIntoSavedCart(): Observable<CartItem[]> {
    return this.cartApi.mergeCart(this.items()).pipe(
      tap({
        next: (items) => this.cartItems.set(items),
        error: () => this.lastSaveFailed.set(true),
      }),
    );
  }

  /** On app start with a stored token: the saved cart is shown. */
  restoreSavedCart(): Observable<CartItem[]> {
    return this.cartApi.getCart().pipe(tap((items) => this.cartItems.set(items)));
  }

  /** On logout: empties this cart only. The saved cart stays on the API for the next login. */
  reset(): void {
    this.cartItems.set([]);
    this.lastSaveFailed.set(false);
  }

  private change(update: (items: CartItem[]) => CartItem[]): void {
    this.cartItems.update(update);
    if (this.auth.signedIn()) {
      this.saves.next(this.items());
    }
  }
}

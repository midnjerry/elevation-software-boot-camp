import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { API_URL } from './api';
import type { CartItem } from './cart-state';

interface SavedCart {
  items: CartItem[];
}

function toLines(items: CartItem[]): { productId: number; quantity: number }[] {
  return items.map(({ productId, quantity }) => ({ productId, quantity }));
}

/** The signed-in user's saved cart on the API. Every call needs a token. */
@Injectable({ providedIn: 'root' })
export class CartApi {
  private readonly http = inject(HttpClient);
  private readonly cartUrl = `${API_URL}/cart`;

  getCart(): Observable<CartItem[]> {
    return this.http.get<SavedCart>(this.cartUrl).pipe(map((cart) => cart.items));
  }

  saveCart(items: CartItem[]): Observable<CartItem[]> {
    return this.http
      .put<SavedCart>(this.cartUrl, { items: toLines(items) })
      .pipe(map((cart) => cart.items));
  }

  mergeCart(items: CartItem[]): Observable<CartItem[]> {
    return this.http
      .post<SavedCart>(`${this.cartUrl}/merge`, { items: toLines(items) })
      .pipe(map((cart) => cart.items));
  }
}

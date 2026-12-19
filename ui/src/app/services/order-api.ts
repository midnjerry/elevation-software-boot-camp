import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from './api';

export interface Checkout {
  customerName: string;
  email: string;
  address: string;
  items: { productId: number; quantity: number }[];
}

export interface OrderItem {
  productId: number;
  productName: string;
  quantity: number;
  price: number;
  lineTotal: number;
}

export interface Order {
  id: number;
  customerName: string;
  email: string;
  address: string;
  total: number;
  items: OrderItem[];
}

@Injectable({ providedIn: 'root' })
export class OrderApi {
  private readonly http = inject(HttpClient);
  private readonly ordersUrl = `${API_URL}/orders`;

  placeOrder(checkout: Checkout): Observable<Order> {
    return this.http.post<Order>(this.ordersUrl, checkout);
  }

  getOrder(id: number): Observable<Order> {
    return this.http.get<Order>(`${this.ordersUrl}/${id}`);
  }
}

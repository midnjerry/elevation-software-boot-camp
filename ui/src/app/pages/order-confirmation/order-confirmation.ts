import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StoreHeader } from '../../components/store-header/store-header';
import { API_UNREACHABLE_MESSAGE } from '../../services/api';
import { Order, OrderApi } from '../../services/order-api';

type LoadState = 'loading' | 'loaded' | 'not-found' | 'error';

@Component({
  selector: 'app-order-confirmation',
  imports: [CurrencyPipe, RouterLink, StoreHeader],
  templateUrl: './order-confirmation.html',
  styleUrl: './order-confirmation.css',
})
export class OrderConfirmation {
  private readonly route = inject(ActivatedRoute);
  private readonly orderApi = inject(OrderApi);

  protected readonly order = signal<Order | null>(null);
  protected readonly state = signal<LoadState>('loading');
  protected readonly errorMessage = signal('');

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.orderApi.getOrder(id).subscribe({
      next: (order) => {
        this.order.set(order);
        this.state.set('loaded');
      },
      error: (error: HttpErrorResponse) => {
        if (error.status === 404) {
          this.state.set('not-found');
          return;
        }
        this.errorMessage.set(
          error.status === 0 ? API_UNREACHABLE_MESSAGE : 'The order could not be loaded.',
        );
        this.state.set('error');
      },
    });
  }
}

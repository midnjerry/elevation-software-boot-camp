import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { StoreHeader } from '../../components/store-header/store-header';
import { API_UNREACHABLE_MESSAGE } from '../../services/api';
import { CartState, lineTotal } from '../../services/cart-state';
import { OrderApi } from '../../services/order-api';

type Field = 'customerName' | 'email' | 'address';
type CheckoutForm = Record<Field, string>;

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

function validate(form: CheckoutForm): CheckoutForm {
  const email = form.email.trim();
  return {
    customerName: form.customerName.trim() ? '' : 'Name is required.',
    email: !email ? 'Email is required.' : EMAIL_PATTERN.test(email) ? '' : 'Enter a valid email.',
    address: form.address.trim() ? '' : 'Address is required.',
  };
}

function orderErrorMessage(error: HttpErrorResponse): string {
  if (error.status === 0) {
    return API_UNREACHABLE_MESSAGE;
  }
  if (error.status === 400) {
    return error.error?.message ?? 'The order was rejected. Check your cart and details.';
  }
  return 'The order could not be placed. Try again.';
}

@Component({
  selector: 'app-checkout',
  imports: [CurrencyPipe, RouterLink, StoreHeader],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {
  private readonly router = inject(Router);
  private readonly orderApi = inject(OrderApi);
  protected readonly cart = inject(CartState);
  protected readonly lineTotal = lineTotal;

  protected readonly form = signal<CheckoutForm>({ customerName: '', email: '', address: '' });
  protected readonly touched = signal<Record<Field, boolean>>({
    customerName: false,
    email: false,
    address: false,
  });
  protected readonly errors = computed(() => validate(this.form()));
  protected readonly valid = computed(() => Object.values(this.errors()).every((error) => !error));
  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal('');

  constructor() {
    if (this.cart.items().length === 0) {
      this.router.navigateByUrl('/cart');
    }
  }

  protected update(field: Field, value: string): void {
    this.form.update((form) => ({ ...form, [field]: value }));
  }

  protected touch(field: Field): void {
    this.touched.update((touched) => ({ ...touched, [field]: true }));
  }

  protected placeOrder(event: Event): void {
    event.preventDefault();
    if (!this.valid() || this.submitting()) {
      return;
    }

    // POST is not idempotent, so the button stays disabled until this call answers.
    this.submitting.set(true);
    this.errorMessage.set('');
    const form = this.form();

    this.orderApi
      .placeOrder({
        customerName: form.customerName.trim(),
        email: form.email.trim(),
        address: form.address.trim(),
        items: this.cart.items().map((item) => ({ productId: item.productId, quantity: item.quantity })),
      })
      .subscribe({
        next: (order) => {
          this.cart.clear();
          this.router.navigate(['/orders', order.id]);
        },
        error: (error: HttpErrorResponse) => {
          this.errorMessage.set(orderErrorMessage(error));
          this.submitting.set(false);
        },
      });
  }
}

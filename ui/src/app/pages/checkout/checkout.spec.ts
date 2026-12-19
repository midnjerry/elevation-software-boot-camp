import { HttpErrorResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Observable, of, throwError } from 'rxjs';
import { CartState } from '../../services/cart-state';
import { Checkout as CheckoutBody, Order, OrderApi } from '../../services/order-api';
import { Product } from '../../services/product-api';
import { Checkout } from './checkout';

@Component({ template: '' })
class Blank {}

const tote: Product = {
  id: 1,
  name: 'Canvas Tote',
  description: '',
  price: 24,
  stock: 18,
  imageUrl: 'products/canvas-tote.jpg',
};

const order: Order = {
  id: 7,
  customerName: 'Alex Rivera',
  email: 'alex@example.com',
  address: '14 Market Street',
  total: 48,
  items: [{ productId: 1, productName: 'Canvas Tote', quantity: 2, price: 24, lineTotal: 48 }],
};

type PlaceOrder = (checkout: CheckoutBody) => Observable<Order>;

async function openCheckout(
  placeOrder: PlaceOrder,
  fillCart = (cart: CartState) => cart.add(tote, 2),
) {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([
        { path: 'checkout', component: Checkout },
        { path: 'cart', component: Blank },
        { path: 'orders/:id', component: Blank },
      ]),
      { provide: OrderApi, useValue: { placeOrder } },
    ],
  });
  fillCart(TestBed.inject(CartState));
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl('/checkout');
  return harness;
}

function type(page: HTMLElement, name: string, value: string): void {
  const field = page.querySelector<HTMLInputElement>(`[name="${name}"]`)!;
  field.value = value;
  field.dispatchEvent(new Event('input'));
  field.dispatchEvent(new Event('blur'));
}

function fillForm(page: HTMLElement): void {
  type(page, 'customerName', 'Alex Rivera');
  type(page, 'email', 'alex@example.com');
  type(page, 'address', '14 Market Street');
}

function placeOrderButton(page: HTMLElement): HTMLButtonElement {
  return Array.from(page.querySelectorAll('button')).find((button) =>
    button.textContent?.includes('Place order'),
  )!;
}

describe('Checkout page', () => {
  it('sends the shopper back to the cart when the cart is empty', async () => {
    const harness = await openCheckout(vi.fn(), () => {});
    await harness.fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/cart');
  });

  it('shows the cart items and total beside the form', async () => {
    const harness = await openCheckout(vi.fn());
    const page = harness.routeNativeElement!;

    expect(page.textContent).toContain('Canvas Tote');
    expect(page.textContent).toContain('$48.00');
  });

  it('shows a field error next to a required field once it is left blank', async () => {
    const harness = await openCheckout(vi.fn());
    const page = harness.routeNativeElement!;
    expect(page.textContent).not.toContain('Name is required.');

    type(page, 'customerName', '');
    harness.detectChanges();

    expect(page.textContent).toContain('Name is required.');
  });

  it('keeps Place order disabled and places nothing until name, email and address are valid', async () => {
    const placeOrder = vi.fn();
    const harness = await openCheckout(placeOrder);
    const page = harness.routeNativeElement!;

    type(page, 'customerName', 'Alex Rivera');
    type(page, 'email', 'alex@example.com');
    harness.detectChanges();
    placeOrderButton(page).click();

    expect(placeOrderButton(page).disabled).toBe(true);
    expect(placeOrder).not.toHaveBeenCalled();

    type(page, 'address', '14 Market Street');
    harness.detectChanges();

    expect(placeOrderButton(page).disabled).toBe(false);
  });

  it('places the order, clears the cart, then opens the confirmation', async () => {
    const placeOrder = vi.fn(() => of(order));
    const harness = await openCheckout(placeOrder);
    const page = harness.routeNativeElement!;

    fillForm(page);
    harness.detectChanges();
    placeOrderButton(page).click();
    await harness.fixture.whenStable();

    expect(placeOrder).toHaveBeenCalledWith({
      customerName: 'Alex Rivera',
      email: 'alex@example.com',
      address: '14 Market Street',
      items: [{ productId: 1, quantity: 2 }],
    });
    expect(TestBed.inject(CartState).items()).toEqual([]);
    expect(TestBed.inject(Router).url).toBe('/orders/7');
  });

  it('stays on checkout and shows the reason when the order is rejected', async () => {
    const rejected = new HttpErrorResponse({
      status: 400,
      error: { message: 'Only 1 Canvas Tote left in stock.' },
    });
    const harness = await openCheckout(vi.fn(() => throwError(() => rejected)));
    const page = harness.routeNativeElement!;

    fillForm(page);
    harness.detectChanges();
    placeOrderButton(page).click();
    harness.detectChanges();

    expect(page.textContent).toContain('Only 1 Canvas Tote left in stock.');
    expect(TestBed.inject(Router).url).toBe('/checkout');
    expect(TestBed.inject(CartState).items().length).toBe(1);
    expect(placeOrderButton(page).disabled).toBe(false);
  });
});

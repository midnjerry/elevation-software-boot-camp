import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Observable, of, throwError } from 'rxjs';
import { Order, OrderApi } from '../../services/order-api';
import { OrderConfirmation } from './order-confirmation';

const order: Order = {
  id: 7,
  customerName: 'Alex Rivera',
  email: 'alex@example.com',
  address: '14 Market Street',
  total: 56,
  items: [
    { productId: 1, productName: 'Canvas Tote', quantity: 1, price: 24, lineTotal: 24 },
    { productId: 4, productName: 'Ceramic Mug', quantity: 2, price: 16, lineTotal: 32 },
  ],
};

async function openConfirmation(url: string, getOrder: (id: number) => Observable<Order>) {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([{ path: 'orders/:id', component: OrderConfirmation }]),
      { provide: OrderApi, useValue: { getOrder } },
    ],
  });
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl(url, OrderConfirmation);
  return harness.routeNativeElement!;
}

describe('Order confirmation page', () => {
  it('shows the order number, items, total and shipping details', async () => {
    const getOrder = vi.fn(() => of(order));
    const page = await openConfirmation('/orders/7', getOrder);

    expect(getOrder).toHaveBeenCalledWith(7);
    expect(page.textContent).toContain('Order 7 is placed.');
    expect(page.textContent).toContain('Ceramic Mug');
    expect(page.textContent).toContain('$32.00');
    expect(page.textContent).toContain('$56.00');
    expect(page.textContent).toContain('Alex Rivera');
    expect(page.textContent).toContain('alex@example.com');
    expect(page.textContent).toContain('14 Market Street');
    expect(page.querySelector('a.button[href="/products"]')?.textContent).toContain(
      'Continue shopping',
    );
  });

  it('says the order was not found on a 404 and links back to the catalog', async () => {
    const page = await openConfirmation('/orders/999', () =>
      throwError(() => new HttpErrorResponse({ status: 404 })),
    );

    expect(page.textContent).toContain('Order not found.');
    expect(page.querySelector('a.button[href="/products"]')?.textContent).toContain(
      'Back to products',
    );
  });
});

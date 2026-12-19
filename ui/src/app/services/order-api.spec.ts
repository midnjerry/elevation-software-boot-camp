import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Checkout, Order, OrderApi } from './order-api';

const checkout: Checkout = {
  customerName: 'Alex Rivera',
  email: 'alex@example.com',
  address: '14 Market Street',
  items: [{ productId: 1, quantity: 2 }],
};

const order: Order = {
  id: 7,
  customerName: 'Alex Rivera',
  email: 'alex@example.com',
  address: '14 Market Street',
  total: 48,
  items: [{ productId: 1, productName: 'Canvas Tote', quantity: 2, price: 24, lineTotal: 48 }],
};

describe('OrderApi', () => {
  let orderApi: OrderApi;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    orderApi = TestBed.inject(OrderApi);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('posts the checkout and emits the saved order', () => {
    let saved: Order | undefined;
    orderApi.placeOrder(checkout).subscribe((result) => (saved = result));

    const request = http.expectOne('http://localhost:8080/api/orders');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(checkout);
    request.flush(order, { status: 201, statusText: 'Created' });

    expect(saved).toEqual(order);
  });

  it('emits an error with status 400 when the order is rejected', () => {
    let status: number | undefined;
    orderApi.placeOrder(checkout).subscribe({ error: (error) => (status = error.status) });

    http
      .expectOne('http://localhost:8080/api/orders')
      .flush({ message: 'The cart is empty.' }, { status: 400, statusText: 'Bad Request' });

    expect(status).toBe(400);
  });

  it('loads one order', () => {
    let loaded: Order | undefined;
    orderApi.getOrder(7).subscribe((result) => (loaded = result));

    http.expectOne('http://localhost:8080/api/orders/7').flush(order);

    expect(loaded).toEqual(order);
  });

  it('emits an error with status 404 for a missing order', () => {
    let status: number | undefined;
    orderApi.getOrder(999).subscribe({ error: (error) => (status = error.status) });

    http
      .expectOne('http://localhost:8080/api/orders/999')
      .flush(null, { status: 404, statusText: 'Not Found' });

    expect(status).toBe(404);
  });
});

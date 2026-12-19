import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { API_URL } from './api';
import { CartApi } from './cart-api';
import { CartItem } from './cart-state';

const toteLine: CartItem = {
  productId: 1,
  name: 'Canvas Tote',
  price: 24,
  imageUrl: 'products/canvas-tote.jpg',
  stock: 18,
  quantity: 2,
};

describe('CartApi', () => {
  let cartApi: CartApi;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    cartApi = TestBed.inject(CartApi);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('reads the saved cart', () => {
    let items: CartItem[] = [];
    cartApi.getCart().subscribe((saved) => (items = saved));

    const request = http.expectOne(`${API_URL}/cart`);
    expect(request.request.method).toBe('GET');
    request.flush({ items: [toteLine] });

    expect(items).toEqual([toteLine]);
  });

  it('replaces the saved cart with the product ids and quantities', () => {
    let items: CartItem[] = [];
    cartApi.saveCart([toteLine]).subscribe((saved) => (items = saved));

    const request = http.expectOne(`${API_URL}/cart`);
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({ items: [{ productId: 1, quantity: 2 }] });
    request.flush({ items: [toteLine] });

    expect(items).toEqual([toteLine]);
  });

  it('merges a guest cart into the saved cart', () => {
    let items: CartItem[] = [];
    cartApi.mergeCart([toteLine]).subscribe((merged) => (items = merged));

    const request = http.expectOne(`${API_URL}/cart/merge`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ items: [{ productId: 1, quantity: 2 }] });
    request.flush({ items: [{ ...toteLine, quantity: 5 }] });

    expect(items[0].quantity).toBe(5);
  });
});

import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { signIn } from '../testing/sign-in';
import { API_URL } from './api';
import { CartItem, CartState } from './cart-state';
import { Product } from './product-api';

const tote: Product = {
  id: 1,
  name: 'Canvas Tote',
  description: '',
  price: 24,
  stock: 18,
  imageUrl: 'products/canvas-tote.jpg',
};

const mug: Product = {
  id: 4,
  name: 'Ceramic Mug',
  description: '',
  price: 16,
  stock: 25,
  imageUrl: 'products/ceramic-mug.jpg',
};

describe('CartState', () => {
  let cart: CartState;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    cart = TestBed.inject(CartState);
    http = TestBed.inject(HttpTestingController);
  });

  // Also proves a guest cart never calls the API.
  afterEach(() => http.verify());

  it('starts empty', () => {
    expect(cart.items()).toEqual([]);
    expect(cart.count()).toBe(0);
    expect(cart.total()).toBe(0);
  });

  it('adds a product with its name, price, image, stock and quantity', () => {
    cart.add(tote, 2);

    expect(cart.items()).toEqual([
      {
        productId: 1,
        name: 'Canvas Tote',
        price: 24,
        imageUrl: 'products/canvas-tote.jpg',
        stock: 18,
        quantity: 2,
      },
    ]);
  });

  it('increases the quantity when the same product is added again, but not above stock', () => {
    cart.add(tote, 10);
    cart.add(tote, 5);
    expect(cart.items()[0].quantity).toBe(15);

    cart.add(tote, 5);
    expect(cart.items()[0].quantity).toBe(18);
    expect(cart.items().length).toBe(1);
  });

  it('changes a quantity and keeps it between 1 and stock', () => {
    cart.add(tote, 1);

    cart.setQuantity(1, 4);
    expect(cart.items()[0].quantity).toBe(4);

    cart.setQuantity(1, 99);
    expect(cart.items()[0].quantity).toBe(18);

    cart.setQuantity(1, 0);
    expect(cart.items()[0].quantity).toBe(1);
  });

  it('removes an item', () => {
    cart.add(tote, 1);
    cart.add(mug, 1);

    cart.remove(1);

    expect(cart.items().map((item) => item.productId)).toEqual([4]);
  });

  it('clears the cart', () => {
    cart.add(tote, 1);
    cart.add(mug, 2);

    cart.clear();

    expect(cart.items()).toEqual([]);
  });

  it('counts the lines and totals the prices', () => {
    cart.add(tote, 1);
    cart.add(mug, 2);

    expect(cart.count()).toBe(2);
    expect(cart.total()).toBe(56);
  });

  describe('when signed in', () => {
    const savedTote: CartItem = {
      productId: 1,
      name: 'Canvas Tote',
      price: 24,
      imageUrl: 'products/canvas-tote.jpg',
      stock: 18,
      quantity: 3,
    };

    function expectSave(): { productId: number; quantity: number }[] {
      const request = http.expectOne(`${API_URL}/cart`);
      expect(request.request.method).toBe('PUT');
      const lines = request.request.body.items;
      request.flush({ items: [] });
      return lines;
    }

    beforeEach(() => signIn());

    it('saves after add, quantity change, remove and clear', () => {
      cart.add(tote, 1);
      expect(expectSave()).toEqual([{ productId: 1, quantity: 1 }]);

      cart.setQuantity(1, 4);
      expect(expectSave()).toEqual([{ productId: 1, quantity: 4 }]);

      cart.add(mug, 1);
      expect(expectSave()).toEqual([
        { productId: 1, quantity: 4 },
        { productId: 4, quantity: 1 },
      ]);

      cart.remove(1);
      expect(expectSave()).toEqual([{ productId: 4, quantity: 1 }]);

      cart.clear();
      expect(expectSave()).toEqual([]);
    });

    it('sends saves one at a time so the last change wins', () => {
      cart.add(tote, 1);
      cart.setQuantity(1, 2);

      expect(expectSave()).toEqual([{ productId: 1, quantity: 1 }]);
      expect(expectSave()).toEqual([{ productId: 1, quantity: 2 }]);
    });

    it('keeps the UI cart and flags the problem when a save fails', () => {
      cart.add(tote, 2);
      http.expectOne(`${API_URL}/cart`).error(new ProgressEvent('error'));

      expect(cart.items()[0].quantity).toBe(2);
      expect(cart.saveFailed()).toBe(true);

      cart.setQuantity(1, 3);
      expectSave();
      expect(cart.saveFailed()).toBe(false);
    });

    it('merges the guest cart into the saved cart and shows the result', () => {
      cart.mergeIntoSavedCart().subscribe();

      const request = http.expectOne(`${API_URL}/cart/merge`);
      expect(request.request.method).toBe('POST');
      request.flush({ items: [savedTote] });

      expect(cart.items()).toEqual([savedTote]);
      expect(cart.count()).toBe(1);
    });

    it('restores the saved cart', () => {
      cart.restoreSavedCart().subscribe();

      http.expectOne(`${API_URL}/cart`).flush({ items: [savedTote] });

      expect(cart.items()).toEqual([savedTote]);
    });

    it('reset empties the UI cart and leaves the saved cart alone', () => {
      cart.restoreSavedCart().subscribe();
      http.expectOne(`${API_URL}/cart`).flush({ items: [savedTote] });

      cart.reset();

      expect(cart.items()).toEqual([]);
    });
  });
});

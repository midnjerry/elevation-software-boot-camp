import { TestBed } from '@angular/core/testing';
import { CartState } from './cart-state';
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

  beforeEach(() => {
    cart = TestBed.inject(CartState);
  });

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
});

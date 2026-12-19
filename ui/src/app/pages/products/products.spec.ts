import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { Product, ProductApi } from '../../services/product-api';
import { Products } from './products';

const tote: Product = {
  id: 1,
  name: 'Canvas Tote',
  description: 'Heavy cotton tote for everyday use.',
  price: 24,
  stock: 18,
  imageUrl: 'products/canvas-tote.jpg',
};

const lamp: Product = {
  id: 2,
  name: 'Desk Lamp',
  description: 'Adjustable lamp for a desk or reading chair.',
  price: 39,
  stock: 0,
  imageUrl: 'products/desk-lamp.jpg',
};

async function renderPage(products: Observable<Product[]>): Promise<HTMLElement> {
  TestBed.configureTestingModule({
    imports: [Products],
    providers: [
      provideRouter([]),
      { provide: ProductApi, useValue: { getProducts: () => products } },
    ],
  });
  const fixture = TestBed.createComponent(Products);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture.nativeElement;
}

describe('Products page', () => {
  it('shows each product with its image, name, price and a link to its page', async () => {
    const page = await renderPage(of([tote, lamp]));
    const cards = page.querySelectorAll('.product-card');

    expect(cards.length).toBe(2);
    expect(cards[0].textContent).toContain('Canvas Tote');
    expect(cards[0].textContent).toContain('$24.00');
    expect(cards[0].querySelector('img')?.getAttribute('src')).toBe('products/canvas-tote.jpg');
    expect(cards[0].getAttribute('href')).toBe('/products/1');
  });

  it('keeps a product with no stock visible and marks it out of stock', async () => {
    const page = await renderPage(of([tote, lamp]));
    const cards = page.querySelectorAll('.product-card');

    expect(cards[0].textContent).not.toContain('Out of stock');
    expect(cards[1].textContent).toContain('Out of stock');
  });

  it('shows the empty state when there are no products', async () => {
    const page = await renderPage(of([]));

    expect(page.textContent).toContain('No products are available yet.');
  });

  it('says the API could not be reached when the call gets no answer', async () => {
    const page = await renderPage(throwError(() => new HttpErrorResponse({ status: 0 })));

    expect(page.textContent).toContain('Could not reach the API.');
  });

  it('says the catalog could not be loaded when the API fails', async () => {
    const page = await renderPage(throwError(() => new HttpErrorResponse({ status: 500 })));

    expect(page.textContent).toContain('The catalog could not be loaded.');
  });
});

import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Observable, of, throwError } from 'rxjs';
import { CartState } from '../../services/cart-state';
import { Product, ProductApi } from '../../services/product-api';
import { ProductDetail } from './product-detail';

const tote: Product = {
  id: 1,
  name: 'Canvas Tote',
  description: 'Heavy cotton tote for everyday use.',
  price: 24,
  stock: 18,
  imageUrl: 'products/canvas-tote.jpg',
};

async function openPage(url: string, getProduct: (id: number) => Observable<Product>) {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([{ path: 'products/:id', component: ProductDetail }]),
      { provide: ProductApi, useValue: { getProduct } },
    ],
  });
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl(url, ProductDetail);
  return harness;
}

function setQuantity(page: HTMLElement, value: string): void {
  const input = page.querySelector<HTMLInputElement>('input[name="quantity"]')!;
  input.value = value;
  input.dispatchEvent(new Event('change'));
}

describe('Product detail page', () => {
  it('loads the product named by the route id and shows its details', async () => {
    const getProduct = vi.fn(() => of(tote));
    const harness = await openPage('/products/1', getProduct);
    const page = harness.routeNativeElement!;

    expect(getProduct).toHaveBeenCalledWith(1);
    expect(page.textContent).toContain('Canvas Tote');
    expect(page.textContent).toContain('$24.00');
    expect(page.textContent).toContain('Heavy cotton tote for everyday use.');
    expect(page.textContent).toContain('In stock: 18');
    expect(page.querySelector('img')?.getAttribute('src')).toBe('products/canvas-tote.jpg');
    expect(page.querySelector<HTMLInputElement>('input[name="quantity"]')?.value).toBe('1');
  });

  it('keeps the quantity between 1 and the stock', async () => {
    const harness = await openPage('/products/1', () => of(tote));
    const page = harness.routeNativeElement!;
    const input = () => page.querySelector<HTMLInputElement>('input[name="quantity"]')!;

    setQuantity(page, '99');
    harness.detectChanges();
    expect(input().value).toBe('18');

    setQuantity(page, '0');
    harness.detectChanges();
    expect(input().value).toBe('1');
  });

  it('adds the product and quantity to the cart', async () => {
    const harness = await openPage('/products/1', () => of(tote));
    const page = harness.routeNativeElement!;

    setQuantity(page, '3');
    page.querySelector<HTMLButtonElement>('button.add-to-cart')!.click();
    harness.detectChanges();

    const cart = TestBed.inject(CartState);
    expect(cart.items().map((item) => [item.productId, item.quantity])).toEqual([[1, 3]]);
    expect(page.textContent).toContain('Added to cart.');
  });

  it('hides Add to cart and says out of stock when stock is 0', async () => {
    const harness = await openPage('/products/1', () => of({ ...tote, stock: 0 }));
    const page = harness.routeNativeElement!;

    expect(page.textContent).toContain('Out of stock.');
    expect(page.textContent).not.toContain('Add to cart');
  });

  it('says the product was not found on a 404 and links back to the catalog', async () => {
    const harness = await openPage('/products/999', () =>
      throwError(() => new HttpErrorResponse({ status: 404 })),
    );
    const page = harness.routeNativeElement!;

    expect(page.textContent).toContain('Product not found.');
    expect(page.querySelector('a[href="/products"]')).not.toBeNull();
  });

  it('says the API could not be reached when the call gets no answer', async () => {
    const harness = await openPage('/products/1', () =>
      throwError(() => new HttpErrorResponse({ status: 0 })),
    );

    expect(harness.routeNativeElement!.textContent).toContain('Could not reach the API.');
  });
});

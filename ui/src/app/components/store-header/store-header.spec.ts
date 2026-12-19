import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CartState } from '../../services/cart-state';
import { StoreHeader } from './store-header';

async function renderHeader(): Promise<HTMLElement> {
  const fixture = TestBed.createComponent(StoreHeader);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture.nativeElement;
}

describe('StoreHeader', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [StoreHeader], providers: [provideRouter([])] });
  });

  it('links to products and the cart, and shows the cart count', async () => {
    const header = await renderHeader();
    const links = Array.from(header.querySelectorAll('a')).map((link) => link.getAttribute('href'));

    expect(links).toContain('/products');
    expect(links).toContain('/cart');
    expect(header.textContent).toContain('Cart (0)');
  });

  it('reads the count from the cart', async () => {
    TestBed.inject(CartState).add(
      { id: 1, name: 'Canvas Tote', description: '', price: 24, stock: 18, imageUrl: '' },
      2,
    );

    const header = await renderHeader();

    expect(header.textContent).toContain('Cart (1)');
  });
});

import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { StoreHeader } from './store-header';

describe('StoreHeader', () => {
  it('links to products and the cart, and shows the cart count', async () => {
    TestBed.configureTestingModule({ imports: [StoreHeader], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(StoreHeader);
    fixture.detectChanges();
    await fixture.whenStable();

    const header = fixture.nativeElement as HTMLElement;
    const links = Array.from(header.querySelectorAll('a')).map((link) => link.getAttribute('href'));

    expect(links).toContain('/products');
    expect(links).toContain('/cart');
    expect(header.textContent).toContain('Cart (0)');
  });
});

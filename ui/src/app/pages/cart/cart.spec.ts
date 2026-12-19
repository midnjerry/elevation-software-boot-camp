import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CartState } from '../../services/cart-state';
import { Product } from '../../services/product-api';
import { Cart } from './cart';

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

async function renderCart(fill: (cart: CartState) => void) {
  TestBed.configureTestingModule({ imports: [Cart], providers: [provideRouter([])] });
  fill(TestBed.inject(CartState));
  const fixture = TestBed.createComponent(Cart);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture;
}

describe('Cart page', () => {
  it('shows each line with its price, quantity and line total, and the order total', async () => {
    const fixture = await renderCart((cart) => {
      cart.add(tote, 1);
      cart.add(mug, 2);
    });
    const page = fixture.nativeElement as HTMLElement;
    const lines = page.querySelectorAll('.cart-line');

    expect(lines.length).toBe(2);
    expect(lines[1].textContent).toContain('Ceramic Mug');
    expect(lines[1].textContent).toContain('$16.00');
    expect(lines[1].textContent).toContain('$32.00');
    expect(lines[1].querySelector<HTMLInputElement>('input')?.value).toBe('2');
    expect(page.textContent).toContain('Total: $56.00');
  });

  it('updates the line total and order total when a quantity changes', async () => {
    const fixture = await renderCart((cart) => {
      cart.add(tote, 1);
      cart.add(mug, 2);
    });
    const page = fixture.nativeElement as HTMLElement;
    const mugQuantity = page.querySelectorAll<HTMLInputElement>('.cart-line input')[1];

    mugQuantity.value = '3';
    mugQuantity.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(page.querySelectorAll('.cart-line')[1].textContent).toContain('$48.00');
    expect(page.textContent).toContain('Total: $72.00');
  });

  it('removes a line', async () => {
    const fixture = await renderCart((cart) => {
      cart.add(tote, 1);
      cart.add(mug, 2);
    });
    const page = fixture.nativeElement as HTMLElement;

    page.querySelector<HTMLButtonElement>('.cart-line button')!.click();
    fixture.detectChanges();

    expect(page.querySelectorAll('.cart-line').length).toBe(1);
    expect(page.textContent).toContain('Total: $32.00');
  });

  it('shows the empty message and disables checkout when the cart is empty', async () => {
    const fixture = await renderCart(() => {});
    const page = fixture.nativeElement as HTMLElement;
    const checkout = Array.from(page.querySelectorAll('button')).find((button) =>
      button.textContent?.includes('Checkout'),
    );

    expect(page.textContent).toContain('Your cart is empty.');
    expect(page.querySelector('a.button[href="/products"]')?.textContent).toContain(
      'Browse products',
    );
    expect(checkout?.disabled).toBe(true);
  });
});

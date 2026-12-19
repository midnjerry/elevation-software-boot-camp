import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { API_URL } from '../../services/api';
import { CartState } from '../../services/cart-state';
import { signIn } from '../../testing/sign-in';
import { StoreHeader } from './store-header';

const tote = {
  id: 1,
  name: 'Canvas Tote',
  description: '',
  price: 24,
  stock: 18,
  imageUrl: '',
};

async function renderHeader(): Promise<HTMLElement> {
  const fixture = TestBed.createComponent(StoreHeader);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture.nativeElement;
}

function links(header: HTMLElement): (string | null)[] {
  return Array.from(header.querySelectorAll('a')).map((link) => link.getAttribute('href'));
}

describe('StoreHeader', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [StoreHeader],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('links to products and the cart, and shows the cart count', async () => {
    const header = await renderHeader();

    expect(links(header)).toContain('/products');
    expect(links(header)).toContain('/cart');
    expect(header.textContent).toContain('Cart (0)');
  });

  it('reads the count from the cart', async () => {
    TestBed.inject(CartState).add(tote, 2);

    const header = await renderHeader();

    expect(header.textContent).toContain('Cart (1)');
  });

  it('shows Login when signed out', async () => {
    const header = await renderHeader();

    expect(links(header)).toContain('/login');
    expect(links(header)).not.toContain('/account');
  });

  it('shows Account in place of Login when signed in', async () => {
    signIn();

    const header = await renderHeader();

    expect(links(header)).toContain('/account');
    expect(links(header)).not.toContain('/login');
  });

  it('says when the cart could not be saved', async () => {
    signIn();
    TestBed.inject(CartState).add(tote, 1);
    TestBed.inject(HttpTestingController)
      .expectOne(`${API_URL}/cart`)
      .error(new ProgressEvent('error'));

    const header = await renderHeader();

    expect(header.textContent).toContain('Your cart could not be saved.');
  });
});

import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { API_URL } from './api';
import { Auth } from './auth';
import { authInterceptor } from './auth-interceptor';
import { CartState } from './cart-state';
import { restoreSession } from './session';

const savedTote = {
  productId: 1,
  name: 'Canvas Tote',
  price: 24,
  imageUrl: 'products/canvas-tote.jpg',
  stock: 18,
  quantity: 2,
};

describe('restoreSession', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  function run(): { done: boolean } {
    const result = { done: false };
    TestBed.runInInjectionContext(restoreSession).subscribe({
      complete: () => (result.done = true),
    });
    return result;
  }

  it('does nothing for a guest', () => {
    expect(run().done).toBe(true);
  });

  it('brings back the user and then their saved cart from a stored token', () => {
    localStorage.setItem('authToken', 'abc');
    const result = run();

    http.expectOne(`${API_URL}/me`).flush({ email: 'alex@example.com', role: 'SHOPPER' });
    http.expectOne(`${API_URL}/cart`).flush({ items: [savedTote] });

    expect(TestBed.inject(Auth).user()?.email).toBe('alex@example.com');
    expect(TestBed.inject(CartState).items()).toEqual([savedTote]);
    expect(result.done).toBe(true);
  });

  it('starts signed out, without an error, when the token is stale', () => {
    localStorage.setItem('authToken', 'stale');
    const result = run();

    http.expectOne(`${API_URL}/me`).flush(null, { status: 401, statusText: 'Unauthorized' });

    expect(TestBed.inject(Auth).signedIn()).toBe(false);
    expect(result.done).toBe(true);
  });
});

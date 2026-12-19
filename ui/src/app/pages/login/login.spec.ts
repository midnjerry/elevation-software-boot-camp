import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { API_URL } from '../../services/api';
import { Auth } from '../../services/auth';
import { authInterceptor } from '../../services/auth-interceptor';
import { CartState } from '../../services/cart-state';
import { Login } from './login';

@Component({ template: '' })
class Blank {}

const tote = {
  id: 1,
  name: 'Canvas Tote',
  description: '',
  price: 24,
  stock: 18,
  imageUrl: 'products/canvas-tote.jpg',
};

async function openLogin() {
  localStorage.clear();
  TestBed.configureTestingModule({
    providers: [
      provideRouter([
        { path: 'login', component: Login },
        { path: 'account', component: Blank },
      ]),
      provideHttpClient(withInterceptors([authInterceptor])),
      provideHttpClientTesting(),
    ],
  });
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl('/login', Login);
  return harness;
}

function type(page: HTMLElement, name: string, value: string): void {
  const field = page.querySelector<HTMLInputElement>(`input[name="${name}"]`)!;
  field.value = value;
  field.dispatchEvent(new Event('input'));
  field.dispatchEvent(new Event('blur'));
}

function signInButton(page: HTMLElement): HTMLButtonElement {
  return Array.from(page.querySelectorAll('button')).find(
    (button) => button.textContent?.trim() === 'Sign in',
  )!;
}

describe('Login page', () => {
  it('asks for an email and a password before Sign in works', async () => {
    const harness = await openLogin();
    const page = harness.routeNativeElement!;

    expect(page.querySelector('input[name="email"]')?.getAttribute('type')).toBe('email');
    expect(page.querySelector('input[name="password"]')?.getAttribute('type')).toBe('password');
    expect(signInButton(page).disabled).toBe(true);

    type(page, 'email', '');
    type(page, 'password', '');
    harness.detectChanges();

    expect(page.textContent).toContain('Email is required.');
    expect(page.textContent).toContain('Password is required.');
  });

  it('signs in, saves the guest cart for the user, then opens /account', async () => {
    const harness = await openLogin();
    const page = harness.routeNativeElement!;
    const http = TestBed.inject(HttpTestingController);
    TestBed.inject(CartState).add(tote, 2);

    type(page, 'email', 'alex@example.com');
    type(page, 'password', 'secret');
    harness.detectChanges();
    signInButton(page).click();
    harness.detectChanges();

    expect(signInButton(page).disabled).toBe(true);
    const login = http.expectOne(`${API_URL}/login`);
    expect(login.request.body).toEqual({ email: 'alex@example.com', password: 'secret' });
    login.flush({ token: 'abc', email: 'alex@example.com', role: 'SHOPPER' });

    const merge = http.expectOne(`${API_URL}/cart/merge`);
    expect(merge.request.body).toEqual({ items: [{ productId: 1, quantity: 2 }] });
    merge.flush({ items: [] });
    await harness.fixture.whenStable();

    expect(TestBed.inject(Auth).signedIn()).toBe(true);
    expect(TestBed.inject(Router).url).toBe('/account');
  });

  it('stays on /login and says the email or password is wrong', async () => {
    const harness = await openLogin();
    const page = harness.routeNativeElement!;

    type(page, 'email', 'alex@example.com');
    type(page, 'password', 'wrong');
    harness.detectChanges();
    signInButton(page).click();
    TestBed.inject(HttpTestingController)
      .expectOne(`${API_URL}/login`)
      .flush(
        { message: 'Email or password is wrong.' },
        { status: 401, statusText: 'Unauthorized' },
      );
    harness.detectChanges();

    expect(page.querySelector('.message.error')?.textContent).toContain(
      'Email or password is wrong.',
    );
    expect(signInButton(page).disabled).toBe(false);
    expect(TestBed.inject(Router).url).toBe('/login');
  });
});

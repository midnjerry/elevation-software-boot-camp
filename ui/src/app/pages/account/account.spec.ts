import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { API_URL } from '../../services/api';
import { Auth, Role } from '../../services/auth';
import { authInterceptor } from '../../services/auth-interceptor';
import { CartState } from '../../services/cart-state';
import { signIn } from '../../testing/sign-in';
import { Account } from './account';

@Component({ template: '' })
class Blank {}

async function openAccount(role: Role, email: string) {
  localStorage.clear();
  TestBed.configureTestingModule({
    providers: [
      provideRouter([
        { path: 'account', component: Account },
        { path: 'admin', component: Blank },
        { path: 'products', component: Blank },
      ]),
      provideHttpClient(withInterceptors([authInterceptor])),
      provideHttpClientTesting(),
    ],
  });
  signIn(role, email);
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl('/account', Account);
  TestBed.inject(HttpTestingController).expectOne(`${API_URL}/me`).flush({ email, role });
  harness.detectChanges();
  return harness;
}

function button(page: HTMLElement, text: string): HTMLButtonElement | undefined {
  return Array.from(page.querySelectorAll('button')).find(
    (candidate) => candidate.textContent?.trim() === text,
  );
}

describe('Account page', () => {
  it('shows a shopper their email and role, without the admin panel', async () => {
    const harness = await openAccount('SHOPPER', 'alex@example.com');
    const page = harness.routeNativeElement!;

    expect(page.textContent).toContain('alex@example.com');
    expect(page.textContent).toContain('Shopper');
    expect(button(page, 'Admin panel')).toBeUndefined();
  });

  it('gives an admin a way into the admin panel', async () => {
    const harness = await openAccount('ADMIN', 'admin@example.com');
    const page = harness.routeNativeElement!;

    expect(page.textContent).toContain('Admin');
    button(page, 'Admin panel')!.click();
    await harness.fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/admin');
  });

  it('logs out: clears the token and the UI cart, then opens /products', async () => {
    const harness = await openAccount('SHOPPER', 'alex@example.com');
    const cart = TestBed.inject(CartState);
    cart.restoreSavedCart().subscribe();
    TestBed.inject(HttpTestingController)
      .expectOne(`${API_URL}/cart`)
      .flush({
        items: [
          { productId: 1, name: 'Canvas Tote', price: 24, imageUrl: '', stock: 18, quantity: 1 },
        ],
      });

    button(harness.routeNativeElement!, 'Log out')!.click();
    await harness.fixture.whenStable();

    expect(TestBed.inject(Auth).token()).toBeNull();
    expect(cart.items()).toEqual([]);
    expect(TestBed.inject(Router).url).toBe('/products');
    TestBed.inject(HttpTestingController).verify();
  });
});

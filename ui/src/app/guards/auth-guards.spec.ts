import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { signIn } from '../testing/sign-in';
import { adminGuard, signedInGuard } from './auth-guards';

function check(guard: typeof signedInGuard): string | boolean {
  const result = TestBed.runInInjectionContext(() =>
    guard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot),
  );
  return result instanceof UrlTree ? result.toString() : (result as boolean);
}

describe('auth guards', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('sends a signed-out visitor to /login', () => {
    expect(check(signedInGuard)).toBe('/login');
    expect(check(adminGuard)).toBe('/login');
  });

  it('lets any signed-in user past the signed-in guard', () => {
    signIn('SHOPPER');

    expect(check(signedInGuard)).toBe(true);
  });

  it('sends a shopper to /admin, which explains the panel is for admins', () => {
    signIn('SHOPPER');

    expect(check(adminGuard)).toBe('/admin');
  });

  it('lets an admin onto the admin pages', () => {
    signIn('ADMIN', 'admin@example.com');

    expect(check(adminGuard)).toBe(true);
  });
});

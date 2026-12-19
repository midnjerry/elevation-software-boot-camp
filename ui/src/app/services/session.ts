import { inject } from '@angular/core';
import { catchError, Observable, of, switchMap } from 'rxjs';
import { Auth } from './auth';
import { CartState } from './cart-state';

/**
 * Runs once on app start, before the first page shows. A stored token brings back the user and
 * then their saved cart. If that fails, the store still opens, signed out or offline.
 */
export function restoreSession(): Observable<unknown> {
  const auth = inject(Auth);
  const cart = inject(CartState);
  if (!auth.token()) {
    return of(null);
  }
  return auth.loadUser().pipe(
    switchMap(() => cart.restoreSavedCart()),
    catchError(() => of(null)),
  );
}

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

/** Signed-out visitors go to /login. */
export const signedInGuard: CanActivateFn = () =>
  inject(Auth).signedIn() || inject(Router).createUrlTree(['/login']);

/**
 * Only an admin gets past. A shopper goes to /admin, which says the panel is for admins.
 * This only guards pages: the API still refuses product writes without an admin token.
 */
export const adminGuard: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);
  if (!auth.signedIn()) {
    return router.createUrlTree(['/login']);
  }
  return auth.isAdmin() || router.createUrlTree(['/admin']);
};

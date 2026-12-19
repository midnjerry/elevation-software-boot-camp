import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { StoreHeader } from '../../components/store-header/store-header';
import { API_UNREACHABLE_MESSAGE } from '../../services/api';
import { Auth } from '../../services/auth';
import { CartState } from '../../services/cart-state';

const ROLE_NAMES = { ADMIN: 'Admin', SHOPPER: 'Shopper' } as const;

@Component({
  selector: 'app-account',
  imports: [StoreHeader],
  templateUrl: './account.html',
  styleUrl: './account.css',
})
export class Account {
  private readonly cart = inject(CartState);
  private readonly router = inject(Router);
  protected readonly auth = inject(Auth);

  protected readonly roleName = computed(() => {
    const user = this.auth.user();
    return user ? ROLE_NAMES[user.role] : '';
  });
  protected readonly errorMessage = signal('');

  constructor() {
    this.auth.loadUser().subscribe({
      error: (error: HttpErrorResponse) => {
        if (error.status === 401) {
          this.router.navigateByUrl('/login');
          return;
        }
        this.errorMessage.set(
          error.status === 0 ? API_UNREACHABLE_MESSAGE : 'Your account could not be loaded.',
        );
      },
    });
  }

  protected openAdminPanel(): void {
    this.router.navigateByUrl('/admin');
  }

  protected logOut(): void {
    this.auth.logout();
    this.cart.reset();
    this.router.navigateByUrl('/products');
  }
}

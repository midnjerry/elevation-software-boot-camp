import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, of, switchMap } from 'rxjs';
import { StoreHeader } from '../../components/store-header/store-header';
import { API_UNREACHABLE_MESSAGE } from '../../services/api';
import { Auth } from '../../services/auth';
import { CartState } from '../../services/cart-state';

type Field = 'email' | 'password';

function loginErrorMessage(error: HttpErrorResponse): string {
  if (error.status === 0) {
    return API_UNREACHABLE_MESSAGE;
  }
  return error.status === 401 ? 'Email or password is wrong.' : 'Sign-in failed. Try again.';
}

@Component({
  selector: 'app-login',
  imports: [StoreHeader],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly auth = inject(Auth);
  private readonly cart = inject(CartState);
  private readonly router = inject(Router);

  protected readonly form = signal<Record<Field, string>>({ email: '', password: '' });
  protected readonly touched = signal<Partial<Record<Field, boolean>>>({});
  protected readonly errors = computed(() => ({
    email: this.form().email.trim() ? '' : 'Email is required.',
    password: this.form().password ? '' : 'Password is required.',
  }));
  protected readonly valid = computed(() => !this.errors().email && !this.errors().password);
  protected readonly signingIn = signal(false);
  protected readonly errorMessage = signal('');

  protected update(field: Field, value: string): void {
    this.form.update((form) => ({ ...form, [field]: value }));
  }

  protected touch(field: Field): void {
    this.touched.update((touched) => ({ ...touched, [field]: true }));
  }

  protected signIn(event: Event): void {
    event.preventDefault();
    if (!this.valid() || this.signingIn()) {
      return;
    }
    this.signingIn.set(true);
    this.errorMessage.set('');

    this.auth
      .login(this.form().email.trim(), this.form().password)
      .pipe(
        // Signed in even if the cart could not be merged. The header then says it was not saved.
        switchMap(() => this.cart.mergeIntoSavedCart().pipe(catchError(() => of(null)))),
      )
      .subscribe({
        next: () => this.router.navigateByUrl('/account'),
        error: (error: HttpErrorResponse) => {
          this.errorMessage.set(loginErrorMessage(error));
          this.signingIn.set(false);
        },
      });
  }
}

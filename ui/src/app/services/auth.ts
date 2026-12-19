import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { API_URL } from './api';

export type Role = 'ADMIN' | 'SHOPPER';

export interface CurrentUser {
  email: string;
  role: Role;
}

interface LoginResponse extends CurrentUser {
  token: string;
}

const TOKEN_KEY = 'authToken';

/** Who is signed in. The token is kept in localStorage so a page reload stays signed in. */
@Injectable({ providedIn: 'root' })
export class Auth {
  private readonly http = inject(HttpClient);
  private readonly currentUser = signal<CurrentUser | null>(null);

  readonly user = this.currentUser.asReadonly();
  readonly signedIn = computed(() => this.user() !== null);
  readonly isAdmin = computed(() => this.user()?.role === 'ADMIN');

  token(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  login(email: string, password: string): Observable<CurrentUser> {
    return this.http.post<LoginResponse>(`${API_URL}/login`, { email, password }).pipe(
      tap(({ token }) => localStorage.setItem(TOKEN_KEY, token)),
      map(({ email, role }) => ({ email, role })),
      tap((user) => this.currentUser.set(user)),
    );
  }

  /** Asks the API who the stored token belongs to. A 401 means the token is stale, so it is dropped. */
  loadUser(): Observable<CurrentUser> {
    return this.http.get<CurrentUser>(`${API_URL}/me`).pipe(
      tap({
        next: (user) => this.currentUser.set(user),
        error: (error: HttpErrorResponse) => {
          if (error.status === 401) {
            this.logout();
          }
        },
      }),
    );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.currentUser.set(null);
  }
}

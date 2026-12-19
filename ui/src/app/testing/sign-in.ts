import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { API_URL } from '../services/api';
import { Auth, Role } from '../services/auth';

/** Signs in through the real Auth service and answers the login call. Needs provideHttpClientTesting. */
export function signIn(role: Role = 'SHOPPER', email = 'alex@example.com'): void {
  TestBed.inject(Auth).login(email, 'secret').subscribe();
  TestBed.inject(HttpTestingController)
    .expectOne(`${API_URL}/login`)
    .flush({ token: 'test-token', email, role });
}

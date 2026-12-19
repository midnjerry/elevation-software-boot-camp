import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { API_URL } from './api';
import { Auth } from './auth';
import { authInterceptor } from './auth-interceptor';

describe('Auth', () => {
  let auth: Auth;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    auth = TestBed.inject(Auth);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('posts the email and password, then stores the token and the user', () => {
    let signedInAs = '';
    auth.login('admin@example.com', 'secret').subscribe((user) => (signedInAs = user.email));

    const request = http.expectOne(`${API_URL}/login`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ email: 'admin@example.com', password: 'secret' });
    request.flush({ token: 'abc', email: 'admin@example.com', role: 'ADMIN' });

    expect(signedInAs).toBe('admin@example.com');
    expect(auth.token()).toBe('abc');
    expect(localStorage.getItem('authToken')).toBe('abc');
    expect(auth.signedIn()).toBe(true);
    expect(auth.isAdmin()).toBe(true);
  });

  it('knows a shopper is not an admin', () => {
    auth.login('alex@example.com', 'secret').subscribe();
    http
      .expectOne(`${API_URL}/login`)
      .flush({ token: 'abc', email: 'alex@example.com', role: 'SHOPPER' });

    expect(auth.signedIn()).toBe(true);
    expect(auth.isAdmin()).toBe(false);
  });

  it('stores nothing when the login is refused', () => {
    let status = 0;
    auth
      .login('admin@example.com', 'wrong')
      .subscribe({ error: (error) => (status = error.status) });

    http.expectOne(`${API_URL}/login`).flush(null, { status: 401, statusText: 'Unauthorized' });

    expect(status).toBe(401);
    expect(auth.token()).toBeNull();
    expect(auth.signedIn()).toBe(false);
  });

  it('loads the current user with the stored token', () => {
    localStorage.setItem('authToken', 'abc');
    auth.loadUser().subscribe();

    const request = http.expectOne(`${API_URL}/me`);
    expect(request.request.headers.get('Authorization')).toBe('Bearer abc');
    request.flush({ email: 'alex@example.com', role: 'SHOPPER' });

    expect(auth.user()).toEqual({ email: 'alex@example.com', role: 'SHOPPER' });
  });

  it('drops a token the API no longer accepts', () => {
    localStorage.setItem('authToken', 'stale');
    auth.loadUser().subscribe({ error: () => undefined });

    http.expectOne(`${API_URL}/me`).flush(null, { status: 401, statusText: 'Unauthorized' });

    expect(auth.token()).toBeNull();
    expect(auth.signedIn()).toBe(false);
  });

  it('keeps the token when the API cannot be reached', () => {
    localStorage.setItem('authToken', 'abc');
    auth.loadUser().subscribe({ error: () => undefined });

    http.expectOne(`${API_URL}/me`).error(new ProgressEvent('error'));

    expect(auth.token()).toBe('abc');
  });

  it('clears the token and the user on logout', () => {
    auth.login('alex@example.com', 'secret').subscribe();
    http
      .expectOne(`${API_URL}/login`)
      .flush({ token: 'abc', email: 'alex@example.com', role: 'SHOPPER' });

    auth.logout();

    expect(auth.token()).toBeNull();
    expect(localStorage.getItem('authToken')).toBeNull();
    expect(auth.signedIn()).toBe(false);
  });
});

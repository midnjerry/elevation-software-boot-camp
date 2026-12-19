import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { API_URL } from './api';
import { authInterceptor } from './auth-interceptor';

describe('authInterceptor', () => {
  let client: HttpClient;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    client = TestBed.inject(HttpClient);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('sends the stored token to the API', () => {
    localStorage.setItem('authToken', 'abc');

    client.put(`${API_URL}/products/1`, {}).subscribe();

    expect(http.expectOne(`${API_URL}/products/1`).request.headers.get('Authorization')).toBe(
      'Bearer abc',
    );
  });

  it('sends no Authorization header when signed out', () => {
    client.get(`${API_URL}/products`).subscribe();

    expect(http.expectOne(`${API_URL}/products`).request.headers.has('Authorization')).toBe(false);
  });

  it('never sends the token to another site', () => {
    localStorage.setItem('authToken', 'abc');

    client.get('https://example.com/data').subscribe();

    expect(http.expectOne('https://example.com/data').request.headers.has('Authorization')).toBe(
      false,
    );
  });
});

import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Service()
export class ProductApiService {
    private readonly http = inject(HttpClient);

    getTestMessage(apiBaseUrl: string): Observable<string> {
      const baseUrl = apiBaseUrl.replace(/\/$/, '');
      return this.http.get(`${baseUrl}/api/test`, { responseType: 'text' });
    }
}

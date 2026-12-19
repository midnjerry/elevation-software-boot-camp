import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BackendApi {
  private readonly http = inject(HttpClient);

  getTestMessage(apiBaseUrl: string): Observable<string> {
    const baseUrl = apiBaseUrl.replace(/\/$/, '');
    return this.http.get(`${baseUrl}/api/test`, { responseType: 'text' });
  }
}

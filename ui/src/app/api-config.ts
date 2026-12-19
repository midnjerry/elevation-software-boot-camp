import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiConfig {
  private readonly http = inject(HttpClient);
  readonly apiBaseUrl = signal('http://localhost:8080');

  load(): Promise<void> {
    if (this.isLocalUi()) {
      this.apiBaseUrl.set('http://localhost:8080');
      return Promise.resolve();
    }

    return firstValueFrom(this.http.get<{ apiBaseUrl?: string }>('/config.json'))
      .then((config) => {
        const apiBaseUrl = config.apiBaseUrl?.trim().replace(/\/$/, '');
        if (apiBaseUrl) {
          this.apiBaseUrl.set(apiBaseUrl);
        }
      })
      .catch(() => {
        this.apiBaseUrl.set('http://localhost:8080');
      });
  }

  private isLocalUi(): boolean {
    const host = window.location.hostname;
    return host === 'localhost' || host === '127.0.0.1';
  }
}

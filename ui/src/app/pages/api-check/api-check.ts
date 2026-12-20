import { Component, inject, signal } from '@angular/core';
import { BackHomeLink } from '../../components/back-home-link/back-home-link';
import { BackendApi } from '../../services/backend-api';
import { ApiCheckView } from './api-check-view/api-check-view';
import { StoreHeader } from '../../components/store-header/store-header';

@Component({
  selector: 'app-api-check',
  imports: [BackHomeLink, ApiCheckView, StoreHeader],
  templateUrl: './api-check.html',
  styleUrl: './api-check.css',
})
export class ApiCheck {
  private readonly backendApi = inject(BackendApi);

  protected readonly apiBaseUrl = signal('http://localhost:8080');
  protected readonly status = signal<'loading' | 'ok' | 'error'>('loading');
  protected readonly message = signal('Checking the API...');

  constructor() {
    this.loadMessage();
  }

  protected onApiBaseUrlChange(value: string): void {
    this.apiBaseUrl.set(value);
  }

  protected loadMessage(): void {
    this.status.set('loading');
    this.message.set('Checking the API...');

    this.backendApi.getTestMessage(this.apiBaseUrl()).subscribe({
      next: (message) => {
        this.status.set('ok');
        this.message.set(message);
      },
      error: () => {
        this.status.set('error');
        this.message.set(
          'Could not reach the API. Start the backend, allow Chrome to connect to this computer, then try again.',
        );
      },
    });
  }
}

import { Component, inject, signal } from '@angular/core';
import { ApiConfig } from '../../api-config';
import { BackHomeLink } from '../../components/back-home-link/back-home-link';
import { BackendApi } from '../../services/backend-api';
import { ApiCheckView } from './api-check-view/api-check-view';

@Component({
  selector: 'app-api-check',
  imports: [BackHomeLink, ApiCheckView],
  templateUrl: './api-check.html',
  styleUrl: './api-check.css',
})
export class ApiCheck {
  private readonly apiConfig = inject(ApiConfig);
  private readonly backendApi = inject(BackendApi);

  protected readonly apiBaseUrl = signal(this.apiConfig.apiBaseUrl());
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

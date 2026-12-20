import { Component, input, output } from '@angular/core';
import { StoreHeader } from '../../../components/store-header/store-header';

@Component({
  selector: 'app-api-check-view',
  templateUrl: './api-check-view.html',
  styleUrl: './api-check-view.css',
  imports: [StoreHeader],
})
export class ApiCheckView {
  readonly apiBaseUrl = input.required<string>();
  readonly status = input.required<'loading' | 'ok' | 'error'>();
  readonly message = input.required<string>();
  readonly apiBaseUrlChange = output<string>();
  readonly check = output<void>();

  protected onApiBaseUrlInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value.trim();
    this.apiBaseUrlChange.emit(value);
  }
}

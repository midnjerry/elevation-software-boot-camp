import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-api-check-view',
  templateUrl: './api-check-view.html',
  styleUrl: './api-check-view.css',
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

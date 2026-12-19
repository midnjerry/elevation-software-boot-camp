import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-store-header',
  imports: [RouterLink],
  templateUrl: './store-header.html',
  styleUrl: './store-header.css',
})
export class StoreHeader {
  protected readonly cartCount = signal(0);
}

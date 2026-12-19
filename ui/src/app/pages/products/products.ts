import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StoreHeader } from '../../components/store-header/store-header';
import { API_UNREACHABLE_MESSAGE } from '../../services/api';
import { Product, ProductApi } from '../../services/product-api';

@Component({
  selector: 'app-products',
  imports: [CurrencyPipe, RouterLink, StoreHeader],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  private readonly productApi = inject(ProductApi);

  protected readonly products = signal<Product[]>([]);
  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');

  constructor() {
    this.productApi.getProducts().subscribe({
      next: (products) => {
        this.products.set(products);
        this.loading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage.set(
          error.status === 0 ? API_UNREACHABLE_MESSAGE : 'The catalog could not be loaded.',
        );
        this.loading.set(false);
      },
    });
  }
}

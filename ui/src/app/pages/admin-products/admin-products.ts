import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdminHeader } from '../../components/admin-header/admin-header';
import { API_UNREACHABLE_MESSAGE, apiErrorMessage } from '../../services/api';
import { Product, ProductApi } from '../../services/product-api';

@Component({
  selector: 'app-admin-products',
  imports: [AdminHeader, CurrencyPipe, RouterLink],
  templateUrl: './admin-products.html',
  styleUrl: './admin-products.css',
})
export class AdminProducts {
  private readonly productApi = inject(ProductApi);

  protected readonly products = signal<Product[]>([]);
  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly search = signal('');
  protected readonly filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.products().filter((product) => product.name.toLowerCase().includes(term));
  });

  protected readonly pendingDelete = signal<Product | null>(null);
  protected readonly deleting = signal(false);
  protected readonly deleteError = signal('');

  constructor() {
    this.load();
  }

  protected askToDelete(product: Product): void {
    this.deleteError.set('');
    this.pendingDelete.set(product);
  }

  protected cancelDelete(): void {
    this.pendingDelete.set(null);
  }

  protected confirmDelete(product: Product): void {
    this.deleting.set(true);
    this.productApi.deleteProduct(product.id).subscribe({
      next: () => {
        this.closeDialog();
        this.load();
      },
      error: (error: HttpErrorResponse) => {
        this.deleteError.set(
          apiErrorMessage(error, 'The product could not be deleted. Try again.'),
        );
        this.closeDialog();
      },
    });
  }

  private closeDialog(): void {
    this.pendingDelete.set(null);
    this.deleting.set(false);
  }

  private load(): void {
    this.productApi.getProducts().subscribe({
      next: (products) => {
        this.products.set(products);
        this.loading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage.set(
          error.status === 0 ? API_UNREACHABLE_MESSAGE : 'The products could not be loaded.',
        );
        this.loading.set(false);
      },
    });
  }
}

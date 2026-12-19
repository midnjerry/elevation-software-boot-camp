import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AdminHeader } from '../../components/admin-header/admin-header';
import { ProductForm } from '../../components/product-form/product-form';
import { API_UNREACHABLE_MESSAGE, apiErrorMessage } from '../../services/api';
import { Product, ProductApi, ProductInput } from '../../services/product-api';

type LoadState = 'loading' | 'loaded' | 'not-found' | 'error';

@Component({
  selector: 'app-admin-product-edit',
  imports: [AdminHeader, ProductForm, RouterLink],
  templateUrl: './admin-product-edit.html',
})
export class AdminProductEdit {
  private readonly router = inject(Router);
  private readonly productApi = inject(ProductApi);
  private readonly id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  protected readonly product = signal<Product | null>(null);
  protected readonly state = signal<LoadState>('loading');
  protected readonly loadError = signal('');
  protected readonly saving = signal(false);
  protected readonly errorMessage = signal('');

  constructor() {
    this.productApi.getProduct(this.id).subscribe({
      next: (product) => {
        this.product.set(product);
        this.state.set('loaded');
      },
      error: (error: HttpErrorResponse) => {
        if (error.status === 404) {
          this.state.set('not-found');
          return;
        }
        this.loadError.set(
          error.status === 0 ? API_UNREACHABLE_MESSAGE : 'The product could not be loaded.',
        );
        this.state.set('error');
      },
    });
  }

  protected update(input: ProductInput): void {
    this.saving.set(true);
    this.errorMessage.set('');
    this.productApi.updateProduct(this.id, input).subscribe({
      next: () => this.backToList(),
      error: (error: HttpErrorResponse) => {
        this.errorMessage.set(apiErrorMessage(error, 'The product could not be saved. Try again.'));
        this.saving.set(false);
      },
    });
  }

  protected backToList(): void {
    this.router.navigateByUrl('/admin/products');
  }
}

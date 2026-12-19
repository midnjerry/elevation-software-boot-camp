import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AdminHeader } from '../../components/admin-header/admin-header';
import { ProductForm } from '../../components/product-form/product-form';
import { apiErrorMessage } from '../../services/api';
import { ProductApi, ProductInput } from '../../services/product-api';

@Component({
  selector: 'app-admin-product-new',
  imports: [AdminHeader, ProductForm],
  templateUrl: './admin-product-new.html',
})
export class AdminProductNew {
  private readonly router = inject(Router);
  private readonly productApi = inject(ProductApi);

  protected readonly saving = signal(false);
  protected readonly errorMessage = signal('');

  protected create(input: ProductInput): void {
    this.saving.set(true);
    this.errorMessage.set('');
    this.productApi.createProduct(input).subscribe({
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

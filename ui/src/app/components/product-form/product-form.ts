import { Component, computed, input, linkedSignal, output, signal } from '@angular/core';
import { ProductInput } from '../../services/product-api';

type Field = 'name' | 'description' | 'price' | 'stock' | 'imageUrl';
type ProductFormValues = Record<Field, string>;

function toFormValues(product: ProductInput | null): ProductFormValues {
  return {
    name: product?.name ?? '',
    description: product?.description ?? '',
    price: product ? product.price.toFixed(2) : '',
    stock: product ? String(product.stock) : '',
    imageUrl: product?.imageUrl ?? '',
  };
}

function priceError(value: string): string {
  if (!value.trim()) {
    return 'Price is required.';
  }
  const price = Number(value);
  return Number.isFinite(price) && price >= 0 ? '' : 'Price must be zero or more.';
}

function stockError(value: string): string {
  if (!value.trim()) {
    return 'Stock is required.';
  }
  const stock = Number(value);
  if (!Number.isInteger(stock)) {
    return 'Stock must be a whole number.';
  }
  return stock >= 0 ? '' : 'Stock must be zero or more.';
}

/** Add and edit share one set of rules, so both pages use this form. */
@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {
  readonly product = input<ProductInput | null>(null);
  readonly saving = input(false);
  readonly errorMessage = input('');
  readonly save = output<ProductInput>();
  readonly cancelled = output<void>();

  protected readonly form = linkedSignal(() => toFormValues(this.product()));
  protected readonly touched = signal<Partial<Record<Field, boolean>>>({});
  protected readonly errors = computed(() => {
    const form = this.form();
    return {
      name: form.name.trim() ? '' : 'Name is required.',
      price: priceError(form.price),
      stock: stockError(form.stock),
    };
  });
  protected readonly valid = computed(() => Object.values(this.errors()).every((error) => !error));

  protected update(field: Field, value: string): void {
    this.form.update((form) => ({ ...form, [field]: value }));
  }

  protected touch(field: Field): void {
    this.touched.update((touched) => ({ ...touched, [field]: true }));
  }

  protected submit(event: Event): void {
    event.preventDefault();
    if (!this.valid() || this.saving()) {
      return;
    }
    const form = this.form();
    this.save.emit({
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
      imageUrl: form.imageUrl.trim(),
    });
  }
}

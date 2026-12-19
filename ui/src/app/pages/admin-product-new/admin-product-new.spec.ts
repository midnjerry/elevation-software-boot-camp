import { HttpErrorResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of, throwError } from 'rxjs';
import { Product, ProductApi } from '../../services/product-api';
import { AdminProductNew } from './admin-product-new';

@Component({ template: '' })
class Blank {}

const saved: Product = {
  id: 11,
  name: 'Rain Jacket',
  description: 'Light shell.',
  price: 39.5,
  stock: 4,
  imageUrl: '',
};

async function openNewProduct(createProduct: ProductApi['createProduct']) {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([
        { path: 'admin/products/new', component: AdminProductNew },
        { path: 'admin/products', component: Blank },
      ]),
      { provide: ProductApi, useValue: { createProduct } },
    ],
  });
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl('/admin/products/new', AdminProductNew);
  return harness;
}

function type(page: HTMLElement, name: string, value: string): void {
  const field = page.querySelector<HTMLInputElement>(`[name="${name}"]`)!;
  field.value = value;
  field.dispatchEvent(new Event('input'));
  field.dispatchEvent(new Event('blur'));
}

function button(page: HTMLElement, text: string): HTMLButtonElement {
  return Array.from(page.querySelectorAll('button')).find(
    (candidate) => candidate.textContent?.trim() === text,
  )!;
}

describe('Add product page', () => {
  it('starts with empty fields and Save blocked', async () => {
    const harness = await openNewProduct(vi.fn());
    const page = harness.routeNativeElement!;
    const values = ['name', 'description', 'price', 'stock', 'imageUrl'].map(
      (name) => page.querySelector<HTMLInputElement>(`[name="${name}"]`)!.value,
    );

    expect(values).toEqual(['', '', '', '', '']);
    expect(button(page, 'Save').disabled).toBe(true);
  });

  it('shows the problem next to each invalid field and keeps Save blocked', async () => {
    const harness = await openNewProduct(vi.fn());
    const page = harness.routeNativeElement!;

    type(page, 'name', '');
    type(page, 'price', '-1');
    type(page, 'stock', '2.5');
    harness.detectChanges();

    expect(page.textContent).toContain('Name is required.');
    expect(page.textContent).toContain('Price must be zero or more.');
    expect(page.textContent).toContain('Stock must be a whole number.');
    expect(button(page, 'Save').disabled).toBe(true);
  });

  it('shows an image preview once an image path is entered', async () => {
    const harness = await openNewProduct(vi.fn());
    const page = harness.routeNativeElement!;

    type(page, 'imageUrl', 'products/canvas-tote.jpg');
    harness.detectChanges();

    expect(page.querySelector('img.preview')?.getAttribute('src')).toBe('products/canvas-tote.jpg');
  });

  it('creates the product, then returns to the list', async () => {
    const createProduct = vi.fn(() => of(saved));
    const harness = await openNewProduct(createProduct);
    const page = harness.routeNativeElement!;

    type(page, 'name', 'Rain Jacket');
    type(page, 'description', 'Light shell.');
    type(page, 'price', '39.50');
    type(page, 'stock', '4');
    harness.detectChanges();
    button(page, 'Save').click();
    await harness.fixture.whenStable();

    expect(createProduct).toHaveBeenCalledWith({
      name: 'Rain Jacket',
      description: 'Light shell.',
      price: 39.5,
      stock: 4,
      imageUrl: '',
    });
    expect(TestBed.inject(Router).url).toBe('/admin/products');
  });

  it('returns to the list on Cancel and creates nothing', async () => {
    const createProduct = vi.fn();
    const harness = await openNewProduct(createProduct);

    button(harness.routeNativeElement!, 'Cancel').click();
    await harness.fixture.whenStable();

    expect(createProduct).not.toHaveBeenCalled();
    expect(TestBed.inject(Router).url).toBe('/admin/products');
  });

  it('stays on the page and shows the reason when the API rejects the product', async () => {
    const rejected = new HttpErrorResponse({
      status: 400,
      error: { message: 'Name is required.' },
    });
    const harness = await openNewProduct(() => throwError(() => rejected));
    const page = harness.routeNativeElement!;

    type(page, 'name', 'Rain Jacket');
    type(page, 'price', '1');
    type(page, 'stock', '1');
    harness.detectChanges();
    button(page, 'Save').click();
    harness.detectChanges();

    expect(page.querySelector('.message.error')?.textContent).toContain('Name is required.');
    expect(TestBed.inject(Router).url).toBe('/admin/products/new');
  });
});

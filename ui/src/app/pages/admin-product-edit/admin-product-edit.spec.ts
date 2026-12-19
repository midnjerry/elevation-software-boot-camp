import { HttpErrorResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of, throwError } from 'rxjs';
import { Product, ProductApi } from '../../services/product-api';
import { AdminProductEdit } from './admin-product-edit';

@Component({ template: '' })
class Blank {}

const tote: Product = {
  id: 1,
  name: 'Canvas Tote',
  description: 'Heavy cotton tote for everyday use.',
  price: 24,
  stock: 18,
  imageUrl: 'products/canvas-tote.jpg',
};

async function openEdit(url: string, productApi: Partial<ProductApi>) {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([
        { path: 'admin/products/:id', component: AdminProductEdit },
        { path: 'admin/products', component: Blank },
      ]),
      { provide: ProductApi, useValue: productApi },
    ],
  });
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl(url, AdminProductEdit);
  return harness;
}

function field(page: HTMLElement, name: string): HTMLInputElement {
  return page.querySelector<HTMLInputElement>(`[name="${name}"]`)!;
}

function type(page: HTMLElement, name: string, value: string): void {
  field(page, name).value = value;
  field(page, name).dispatchEvent(new Event('input'));
  field(page, name).dispatchEvent(new Event('blur'));
}

function button(page: HTMLElement, text: string): HTMLButtonElement {
  return Array.from(page.querySelectorAll('button')).find(
    (candidate) => candidate.textContent?.trim() === text,
  )!;
}

describe('Edit product page', () => {
  it('fills every field with the current values and shows the current image', async () => {
    const getProduct = vi.fn(() => of(tote));
    const harness = await openEdit('/admin/products/1', { getProduct });
    const page = harness.routeNativeElement!;

    expect(getProduct).toHaveBeenCalledWith(1);
    expect(field(page, 'name').value).toBe('Canvas Tote');
    expect(field(page, 'description').value).toBe('Heavy cotton tote for everyday use.');
    expect(field(page, 'price').value).toBe('24.00');
    expect(field(page, 'stock').value).toBe('18');
    expect(field(page, 'imageUrl').value).toBe('products/canvas-tote.jpg');
    expect(page.querySelector('img.preview')?.getAttribute('src')).toBe('products/canvas-tote.jpg');
    expect(button(page, 'Save').disabled).toBe(false);
  });

  it('uses the same validation as the add page', async () => {
    const harness = await openEdit('/admin/products/1', { getProduct: () => of(tote) });
    const page = harness.routeNativeElement!;

    type(page, 'name', ' ');
    type(page, 'stock', '-3');
    harness.detectChanges();

    expect(page.textContent).toContain('Name is required.');
    expect(page.textContent).toContain('Stock must be zero or more.');
    expect(button(page, 'Save').disabled).toBe(true);
  });

  it('saves the changes, then returns to the list', async () => {
    const updateProduct = vi.fn(() => of({ ...tote, name: 'Canvas Tote XL' }));
    const harness = await openEdit('/admin/products/1', {
      getProduct: () => of(tote),
      updateProduct,
    });
    const page = harness.routeNativeElement!;

    type(page, 'name', 'Canvas Tote XL');
    harness.detectChanges();
    button(page, 'Save').click();
    await harness.fixture.whenStable();

    expect(updateProduct).toHaveBeenCalledWith(1, {
      name: 'Canvas Tote XL',
      description: 'Heavy cotton tote for everyday use.',
      price: 24,
      stock: 18,
      imageUrl: 'products/canvas-tote.jpg',
    });
    expect(TestBed.inject(Router).url).toBe('/admin/products');
  });

  it('returns to the list on Cancel and changes nothing', async () => {
    const updateProduct = vi.fn();
    const harness = await openEdit('/admin/products/1', {
      getProduct: () => of(tote),
      updateProduct,
    });

    button(harness.routeNativeElement!, 'Cancel').click();
    await harness.fixture.whenStable();

    expect(updateProduct).not.toHaveBeenCalled();
    expect(TestBed.inject(Router).url).toBe('/admin/products');
  });

  it('says the product was not found on a 404 and links back to the list', async () => {
    const harness = await openEdit('/admin/products/999', {
      getProduct: () => throwError(() => new HttpErrorResponse({ status: 404 })),
    });
    const page = harness.routeNativeElement!;

    expect(page.textContent).toContain('Product not found.');
    expect(page.querySelector('a.button[href="/admin/products"]')?.textContent).toContain(
      'Back to products',
    );
  });
});

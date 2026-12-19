import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { Product, ProductApi } from '../../services/product-api';
import { AdminProducts } from './admin-products';

const tote: Product = {
  id: 1,
  name: 'Canvas Tote',
  description: '',
  price: 24,
  stock: 18,
  imageUrl: 'products/canvas-tote.jpg',
};

const mug: Product = {
  id: 4,
  name: 'Ceramic Mug',
  description: '',
  price: 16,
  stock: 25,
  imageUrl: 'products/ceramic-mug.jpg',
};

async function renderList(productApi: Partial<ProductApi>) {
  TestBed.configureTestingModule({
    imports: [AdminProducts],
    providers: [provideRouter([]), { provide: ProductApi, useValue: productApi }],
  });
  const fixture = TestBed.createComponent(AdminProducts);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture;
}

function button(within: Element, text: string): HTMLButtonElement {
  return Array.from(within.querySelectorAll('button')).find(
    (candidate) => candidate.textContent?.trim() === text,
  )!;
}

function search(page: HTMLElement, text: string): void {
  const input = page.querySelector<HTMLInputElement>('input[name="search"]')!;
  input.value = text;
  input.dispatchEvent(new Event('input'));
}

describe('Admin products page', () => {
  it('lists every product with its image, name, price, stock, Edit and Delete', async () => {
    const fixture = await renderList({ getProducts: () => of([tote, mug]) });
    const page = fixture.nativeElement as HTMLElement;
    const rows = page.querySelectorAll('.product-row');

    expect(rows.length).toBe(2);
    expect(rows[0].textContent).toContain('Canvas Tote');
    expect(rows[0].textContent).toContain('$24.00');
    expect(rows[0].textContent).toContain('18');
    expect(rows[0].querySelector('img')?.getAttribute('src')).toBe('products/canvas-tote.jpg');
    expect(rows[0].querySelector('a')?.getAttribute('href')).toBe('/admin/products/1');
    expect(button(rows[0], 'Delete')).toBeTruthy();
    expect(page.querySelector('a[href="/admin/products/new"]')?.textContent).toContain(
      'Add product',
    );
  });

  it('filters the list by name as the admin types', async () => {
    const fixture = await renderList({ getProducts: () => of([tote, mug]) });
    const page = fixture.nativeElement as HTMLElement;

    search(page, 'MUG');
    fixture.detectChanges();

    const rows = page.querySelectorAll('.product-row');
    expect(rows.length).toBe(1);
    expect(rows[0].textContent).toContain('Ceramic Mug');
  });

  it('says when no product matches the search', async () => {
    const fixture = await renderList({ getProducts: () => of([tote, mug]) });
    const page = fixture.nativeElement as HTMLElement;

    search(page, 'xyz');
    fixture.detectChanges();

    expect(page.textContent).toContain('No products match "xyz".');
  });

  it('says when there are no products yet', async () => {
    const fixture = await renderList({ getProducts: () => of([]) });

    expect(fixture.nativeElement.textContent).toContain('No products yet.');
  });

  it('asks before deleting and keeps the product until the admin confirms', async () => {
    const deleteProduct = vi.fn();
    const fixture = await renderList({ getProducts: () => of([tote, mug]), deleteProduct });
    const page = fixture.nativeElement as HTMLElement;

    button(page.querySelector('.product-row')!, 'Delete').click();
    fixture.detectChanges();

    expect(page.querySelector('[role="dialog"]')?.textContent).toContain('Delete Canvas Tote?');
    expect(page.querySelectorAll('.product-row').length).toBe(2);
    expect(deleteProduct).not.toHaveBeenCalled();
  });

  it('closes the confirmation on Cancel and leaves the product in place', async () => {
    const deleteProduct = vi.fn();
    const fixture = await renderList({ getProducts: () => of([tote, mug]), deleteProduct });
    const page = fixture.nativeElement as HTMLElement;

    button(page.querySelector('.product-row')!, 'Delete').click();
    fixture.detectChanges();
    button(page.querySelector('[role="dialog"]')!, 'Cancel').click();
    fixture.detectChanges();

    expect(page.querySelector('[role="dialog"]')).toBeNull();
    expect(page.querySelectorAll('.product-row').length).toBe(2);
    expect(deleteProduct).not.toHaveBeenCalled();
  });

  it('deletes on confirm, then reloads the list', async () => {
    const getProducts = vi
      .fn()
      .mockReturnValueOnce(of([tote, mug]))
      .mockReturnValueOnce(of([mug]));
    const deleteProduct = vi.fn(() => of(undefined));
    const fixture = await renderList({ getProducts, deleteProduct });
    const page = fixture.nativeElement as HTMLElement;

    button(page.querySelector('.product-row')!, 'Delete').click();
    fixture.detectChanges();
    button(page.querySelector('[role="dialog"]')!, 'Delete').click();
    fixture.detectChanges();

    expect(deleteProduct).toHaveBeenCalledWith(1);
    expect(getProducts).toHaveBeenCalledTimes(2);
    expect(page.querySelector('[role="dialog"]')).toBeNull();
    expect(page.querySelectorAll('.product-row').length).toBe(1);
  });

  it('shows why a delete was refused', async () => {
    const refused = new HttpErrorResponse({
      status: 400,
      error: { message: 'This product is on an order, so it cannot be deleted.' },
    });
    const fixture = await renderList({
      getProducts: () => of([tote]),
      deleteProduct: () => throwError(() => refused),
    });
    const page = fixture.nativeElement as HTMLElement;

    button(page.querySelector('.product-row')!, 'Delete').click();
    fixture.detectChanges();
    button(page.querySelector('[role="dialog"]')!, 'Delete').click();
    fixture.detectChanges();

    expect(page.textContent).toContain('This product is on an order, so it cannot be deleted.');
    expect(page.querySelectorAll('.product-row').length).toBe(1);
  });
});

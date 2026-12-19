import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AdminHeader } from './admin-header';

describe('AdminHeader', () => {
  it('names the admin area and links to the product list', async () => {
    TestBed.configureTestingModule({ imports: [AdminHeader], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(AdminHeader);
    fixture.detectChanges();
    await fixture.whenStable();
    const header = fixture.nativeElement as HTMLElement;

    expect(header.textContent).toContain('Store Admin');
    expect(header.querySelector('nav a')?.getAttribute('href')).toBe('/admin/products');
    expect(header.querySelector('nav a')?.textContent).toContain('Products');
  });
});

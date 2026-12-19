import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AdminHeader } from './admin-header';

describe('AdminHeader', () => {
  it('names the admin area and links to the panel, the products and the account', async () => {
    TestBed.configureTestingModule({ imports: [AdminHeader], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(AdminHeader);
    fixture.detectChanges();
    await fixture.whenStable();
    const header = fixture.nativeElement as HTMLElement;
    const nav = Array.from(header.querySelectorAll('nav a')).map((link) => [
      link.getAttribute('href'),
      link.textContent?.trim(),
    ]);

    expect(header.querySelector('.brand')?.textContent).toContain('Store Admin');
    expect(header.querySelector('.brand')?.getAttribute('href')).toBe('/admin');
    expect(nav).toEqual([
      ['/admin/products', 'Products'],
      ['/account', 'Account'],
    ]);
  });
});

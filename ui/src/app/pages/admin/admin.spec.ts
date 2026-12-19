import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Role } from '../../services/auth';
import { signIn } from '../../testing/sign-in';
import { Admin } from './admin';

async function renderPanel(role: Role) {
  localStorage.clear();
  TestBed.configureTestingModule({
    imports: [Admin],
    providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
  });
  signIn(role);
  const fixture = TestBed.createComponent(Admin);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('Admin panel page', () => {
  it('gives an admin the way to manage products', async () => {
    const page = await renderPanel('ADMIN');

    expect(page.querySelector('h1')?.textContent).toContain('Admin panel');
    expect(page.textContent).toContain('Catalog');
    expect(page.querySelector('main a[href="/admin/products"]')?.textContent).toContain(
      'Manage products',
    );
  });

  it('tells a shopper the panel is only for admins and links back to the account', async () => {
    const page = await renderPanel('SHOPPER');

    expect(page.textContent).toContain('Admin panel is only for admins.');
    expect(page.querySelector('main a[href="/account"]')?.textContent).toContain('Back to account');
    expect(page.textContent).not.toContain('Manage products');
  });
});

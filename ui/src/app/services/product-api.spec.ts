import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Product, ProductApi } from './product-api';

const tote: Product = {
  id: 1,
  name: 'Canvas Tote',
  description: 'Heavy cotton tote for everyday use.',
  price: 24,
  stock: 18,
  imageUrl: 'products/canvas-tote.jpg',
};

describe('ProductApi', () => {
  let productApi: ProductApi;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    productApi = TestBed.inject(ProductApi);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('emits the product list', () => {
    let products: Product[] = [];
    productApi.getProducts().subscribe((result) => (products = result));

    http.expectOne('http://localhost:8080/api/products').flush([tote]);

    expect(products).toEqual([tote]);
  });

  it('emits one product', () => {
    let product: Product | undefined;
    productApi.getProduct(1).subscribe((result) => (product = result));

    http.expectOne('http://localhost:8080/api/products/1').flush(tote);

    expect(product).toEqual(tote);
  });

  it('emits an error with status 404 for a missing product', () => {
    let status: number | undefined;
    productApi.getProduct(999).subscribe({ error: (error) => (status = error.status) });

    http
      .expectOne('http://localhost:8080/api/products/999')
      .flush(null, { status: 404, statusText: 'Not Found' });

    expect(status).toBe(404);
  });
});

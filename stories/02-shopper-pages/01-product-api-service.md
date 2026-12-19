# Product API service

The page should not call `HttpClient` itself. Put product HTTP calls in a service, the same way `BackendApi` calls `GET /api/test`.

`HttpClient` methods return an Observable. That Observable emits the product list or one product when the API answers, or an error if the call fails. The service returns the Observable. It does not subscribe. The page subscribes, because the page owns what to show.

## Tasks

- [ ] Create a product service in `ui/src/app/services/`, for example `product-api.ts`.
- [ ] Mark it `@Injectable({ providedIn: 'root' })` so pages can inject it.
- [ ] Inject `HttpClient`.
- [ ] Add a method that gets `http://localhost:8080/api/products` and returns `Observable<Product[]>`.
- [ ] Add a method that gets `http://localhost:8080/api/products/{id}` and returns `Observable<Product>`.
- [ ] Type the product fields: `id`, `name`, `description`, `price`, `stock`, `imageUrl`.

Do not store the catalog on the service unless you have a reason. The page can keep the list it just loaded.

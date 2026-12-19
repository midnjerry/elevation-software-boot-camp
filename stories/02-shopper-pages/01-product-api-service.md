# Product API service

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Shopper pages"]:::rest
  Shared["Shared component"]:::rest
  Service["Product API service"]:::here
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

The page should not call `HttpClient` itself. Put product HTTP calls in a service, the same way `BackendApi` calls `GET /api/test`.

A service is TypeScript only. It has no HTML and no CSS. The page component owns the screen.

`HttpClient` methods return an Observable. That Observable emits the product list or one product when the API answers, or an error if the call fails. The service returns the Observable. It does not subscribe. The page subscribes, because the page owns what to show.

These calls are REST `GET`s. A successful list or detail call returns status `200` and JSON. A missing product returns `404`, which `HttpClient` delivers as an error on the Observable. The page then shows the not-found state.

If the backend is stopped, or CORS blocks the call, the browser never gets an API answer. `HttpClient` reports that as status `0`. That is not a `404`. The catalog page should say it could not reach the API.

## Tasks

- [ ] Create a product service in `ui/src/app/services/`, for example `product-api.ts`.
- [ ] Mark it `@Injectable({ providedIn: 'root' })` so pages can inject it.
- [ ] Inject `HttpClient`.
- [ ] Add a method that gets `http://localhost:8080/api/products` and returns `Observable<Product[]>`.
- [ ] Add a method that gets `http://localhost:8080/api/products/{id}` and returns `Observable<Product>`.
- [ ] Type the product fields: `id`, `name`, `description`, `price`, `stock`, `imageUrl`.

Do not store the catalog on the service unless you have a reason. The page can keep the list it just loaded.

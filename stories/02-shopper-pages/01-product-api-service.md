# Product API service

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Shopper pages"]:::ui
  Shared["Shared component"]:::ui
  Service["Product API service"]:::ui
  Api["Controllers"]:::backend
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Service current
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

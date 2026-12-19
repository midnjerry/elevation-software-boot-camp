# Order API service

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Checkout and confirmation"]:::ui
  Shared["Shared component"]:::ui
  Service["Order API service"]:::ui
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

Checkout and confirmation call the API through this service. The page components should not call `HttpClient` themselves.

This service is TypeScript only. It has no HTML and no CSS.

`POST` and `GET` both return Observables. The checkout page subscribes to the place-order call. The confirmation page subscribes to the load-order call.

A successful `POST /api/orders` returns `201` and the saved order, including `id`. A rejected order returns `400`, which arrives as an error on the Observable. A successful `GET /api/orders/{id}` returns `200`. A missing order returns `404`.

The page reads `error.status`. `400` means checkout was rejected. `404` means that order does not exist. `0` means the API could not be reached. Show a different message for each.

## Tasks

- [ ] Create an order API service in `ui/src/app/services/`.
- [ ] Mark it `@Injectable({ providedIn: 'root' })`.
- [ ] Inject `HttpClient`.
- [ ] Add a method that posts the checkout body to `http://localhost:8080/api/orders` and returns an Observable of the saved order.
- [ ] Add a method that gets `http://localhost:8080/api/orders/{id}` and returns an Observable of that order.

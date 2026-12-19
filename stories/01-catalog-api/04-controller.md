# Product controller

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Ui["Angular UI"]:::ui
  Controller["ProductController"]:::backend
  Service["ProductService"]:::backend
  Repo["Repository"]:::backend
  Entity["Entity"]:::backend
  Db[("Database")]:::database
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Controller current
```

The controller is the HTTP door. It should stay thin: read the request, call the service, return JSON.

## REST

A REST API names resources with URLs and uses HTTP methods for the action.

- `GET /api/products` reads the product collection.
- `GET /api/products/{id}` reads one product.

`GET` is safe: it does not change the database. `GET` is also idempotent: calling it twice returns the same kind of result and leaves the store unchanged.

`SampleController` already shows a `GET`. It returns the text `hello world`. These product endpoints return JSON.

## Expected returns

| Request | Success | Failure |
| --- | --- | --- |
| `GET /api/products` | `200` and a JSON array. An empty catalog is still `200` with `[]`. | |
| `GET /api/products/{id}` | `200` and one JSON product | `404` when that id does not exist |

Each product JSON object includes `id`, `name`, `description`, `price`, `stock`, and `imageUrl`.

You can return the `Product` entity, or a response class with the same fields. Either is fine if the UI can read those names.

## Catch the custom exception

`ProductService` throws `ProductNotFoundException` when the id is missing. That exception is not an HTTP response. The controller has to catch it.

Call the service inside `try`. On success, return `200` and the product. Catch `ProductNotFoundException` and return `404`.

If the controller does not catch it, Spring Boot returns `500`. The product detail page then cannot show the not-found state.

Catch the exception in this controller. Do not add a global handler class.

## Tasks

- [ ] Create `ProductController`.
- [ ] Inject `ProductService`. Do not inject `ProductRepository`.
- [ ] Add `GET /api/products` that returns the product list with status `200`.
- [ ] Add `GET /api/products/{id}` that returns one product with status `200`.
- [ ] Catch `ProductNotFoundException` and return HTTP `404`.
- [ ] Return JSON with `id`, `name`, `description`, `price`, `stock`, and `imageUrl`.

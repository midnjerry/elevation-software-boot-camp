# Product controller

You are working on the highlighted piece.

```mermaid
flowchart LR
  Ui["Angular UI"]:::rest
  Controller["ProductController"]:::here
  Service["ProductService"]:::rest
  Repo["Repository"]:::rest
  Entity["Entity"]:::rest
  Db[("Database")]:::rest
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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

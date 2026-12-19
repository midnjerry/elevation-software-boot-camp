# Product controller writes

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

## REST

- `POST /api/products` creates a product. The JSON body has the fields. The database assigns the id.
- `PUT /api/products/{id}` replaces that product with the JSON body.
- `DELETE /api/products/{id}` removes that product.

`POST` is not idempotent. Posting the same body twice creates two products.

`PUT` is idempotent. Sending the same body to the same id twice leaves that product the same.

`DELETE` is idempotent. After the first success, that product stays gone. A second `DELETE` for the same id still returns `204`, because the catalog is already in the requested state.

## Expected returns

| Request | Success | Failure |
| --- | --- | --- |
| `POST /api/products` | `201` and the saved product JSON, including the new `id` | `400` when a field is invalid |
| `PUT /api/products/{id}` | `200` and the saved product JSON | `400` when a field is invalid. `404` when that id does not exist. |
| `DELETE /api/products/{id}` | `204` with an empty body, including when that id is already gone | `400` when an order still uses that product |

Accept JSON with `name`, `description`, `price`, `stock`, and `imageUrl`. The create body does not need an id.

## Catch the custom exceptions

`ProductService` throws `InvalidProductException` when a field is bad. Catch that and return `400`.

`ProductService` throws `ProductNotFoundException` when update cannot find the id. Catch that and return `404`.

Delete returns `204` even when the id is already gone. If delete throws `InvalidProductException` because an order still uses the product, catch that and return `400`.

Call each service method inside `try`. Catch the exception in this controller. Do not add a global handler class. An uncaught exception becomes `500`, and the admin page cannot show the real problem.

## Tasks

- [ ] Add `POST /api/products` on `ProductController`. Call the service create method. Return status `201` and the saved product.
- [ ] Add `PUT /api/products/{id}`. Call the service update method. Return status `200` and the saved product.
- [ ] Add `DELETE /api/products/{id}`. Call the service delete method. Return status `204` and no body.
- [ ] Catch `InvalidProductException` and return `400`.
- [ ] Catch `ProductNotFoundException` on update and return `404`.
- [ ] Return `204` on delete even when that id is already gone.
- [ ] Keep the controller free of repository calls.

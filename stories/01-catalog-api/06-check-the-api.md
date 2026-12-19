# Check the catalog API

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Bruno["Bruno or browser"]:::third
  Controller["ProductController"]:::backend
  Service["ProductService"]:::backend
  Repo["ProductRepository"]:::backend
  Db[("H2")]:::database
  Bruno --> Controller --> Service --> Repo --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Controller current
```

Keep the backend running. Use the browser or Bruno. In Bruno, read the status code as well as the body. A browser address bar hides the status, so Bruno is the better check for `404`.

These are `GET` calls. Calling the same URL twice should return the same products and leave the database unchanged.

## Tasks

- [ ] `GET http://localhost:8080/api/products` returns status `200` and 10 products.
- [ ] `GET http://localhost:8080/api/products/1` returns status `200` and Canvas Tote, with `id`, `name`, `description`, `price`, `stock`, and `imageUrl`.
- [ ] `GET http://localhost:8080/api/products/999` returns status `404`. If you see `500`, the controller did not catch `ProductNotFoundException`.
- [ ] Call `GET /api/products` a second time. You should still see the same 10 products.
- [ ] Open `http://localhost:8080/h2-console` and confirm the `PRODUCT` rows are there. JDBC URL: `jdbc:h2:mem:bootcamp`. User: `sa`. Password: blank.

`GET /api/test` should still return `hello world`.

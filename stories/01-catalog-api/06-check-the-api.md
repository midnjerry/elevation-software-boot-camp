# Check the catalog API

You are working on the highlighted piece.

```mermaid
flowchart LR
  Bruno["Bruno or browser"]:::rest
  Controller["ProductController"]:::here
  Service["ProductService"]:::rest
  Repo["ProductRepository"]:::rest
  Db[("H2")]:::rest
  Bruno --> Controller --> Service --> Repo --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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

# Check the write API

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Bruno["Bruno"]:::third
  Controller["ProductController"]:::backend
  Service["ProductService"]:::backend
  Repo["ProductRepository"]:::backend
  Db[("Database")]:::database
  Bruno --> Controller --> Service --> Repo --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Controller current
```

Use Bruno so you can see the status code and the body. Send each write once, then confirm with `GET`.

For `POST` and `PUT`, set the Bruno body to JSON. Send `name`, `description`, `price`, `stock`, and `imageUrl`. Bruno should send `Content-Type: application/json`. A write with no body, or with the wrong content type, is not a valid check.

## Tasks

- [ ] `POST /api/products` with a JSON body returns status `201` and the product with a new id.
- [ ] `PUT /api/products/{id}` with a JSON body returns status `200` and the changed product.
- [ ] Send that same `PUT` body a second time. The product stays the same, and the status is still `200`.
- [ ] `DELETE /api/products/{id}` returns status `204` and an empty body.
- [ ] Send that same `DELETE` a second time. The status is still `204`, and the product stays gone.
- [ ] A blank name on `POST` or `PUT` returns status `400`. If you see `500`, the controller did not catch `InvalidProductException`.
- [ ] `PUT` for id 999 returns status `404`. If you see `500`, the controller did not catch `ProductNotFoundException`.
- [ ] `GET /api/products` shows the change.

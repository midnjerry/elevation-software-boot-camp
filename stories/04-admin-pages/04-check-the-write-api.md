# Check the write API

You are working on the highlighted piece.

```mermaid
flowchart LR
  Bruno["Bruno"]:::rest
  Controller["ProductController"]:::here
  Service["ProductService"]:::rest
  Repo["ProductRepository"]:::rest
  Db[("Database")]:::rest
  Bruno --> Controller --> Service --> Repo --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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

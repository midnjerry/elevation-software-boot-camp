# Check the order API

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Bruno["Bruno"]:::third
  Controller["OrderController"]:::backend
  Service["OrderService"]:::backend
  Repo["OrderRepository"]:::backend
  Db[("Database")]:::database
  Bruno --> Controller --> Service --> Repo --> Db
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Controller current
```

Use Bruno so you can see the status code. `POST` creates a new order each time it succeeds, so send a valid checkout once, then read that order with `GET`.

Set the Bruno body to JSON and send `Content-Type: application/json`. A valid body looks like this:

```json
{
  "customerName": "Jerry",
  "email": "jerry@example.com",
  "address": "1 Main St",
  "items": [{ "productId": 1, "quantity": 1 }]
}
```

The API reads those field names. A `POST` with no JSON body cannot place the order.

## Tasks

- [ ] `POST /api/orders` with that JSON body returns status `201` and an order `id`.
- [ ] `GET /api/orders/{id}` returns status `200` and that order.
- [ ] `GET /api/orders/999` returns status `404`. If you see `500`, the controller did not catch `OrderNotFoundException`.
- [ ] A quantity above stock returns status `400` and does not create an order. If you see `500`, the controller did not catch `InvalidOrderException`.
- [ ] After a successful order, `GET /api/products/{id}` shows the reduced stock.
- [ ] Call `GET /api/orders/{id}` a second time. The order is unchanged.

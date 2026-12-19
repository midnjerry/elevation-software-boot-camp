# Check the order API

You are working on the highlighted piece.

```mermaid
flowchart LR
  Bruno["Bruno"]:::rest
  Controller["OrderController"]:::here
  Service["OrderService"]:::rest
  Repo["OrderRepository"]:::rest
  Db[("Database")]:::rest
  Bruno --> Controller --> Service --> Repo --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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

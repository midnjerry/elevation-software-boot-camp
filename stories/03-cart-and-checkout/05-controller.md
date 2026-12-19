# Order controller

You are working on the highlighted piece.

```mermaid
flowchart LR
  Ui["Angular UI"]:::rest
  Controller["OrderController"]:::here
  Service["OrderService"]:::rest
  Repo["Repository"]:::rest
  Entity["Entity"]:::rest
  Db[("Database")]:::rest
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

The controller accepts the checkout request and asks `OrderService` to place or load the order.

## REST

- `POST /api/orders` creates an order. The JSON body is the checkout: customer fields and cart lines.
- `GET /api/orders/{id}` reads that order.

`POST` is not idempotent. Sending the same checkout twice can create two orders and reduce stock twice. The checkout page should send **Place order** once, and disable the button while the request is in flight.

`GET` stays safe and idempotent. Reading the same order twice does not change stock.

## Expected returns

| Request | Success | Failure |
| --- | --- | --- |
| `POST /api/orders` | `201` and the saved order JSON, including `id`, items, and total | `400` when a field is blank, the cart is empty, a product is missing, or quantity is above stock |
| `GET /api/orders/{id}` | `200` and the order JSON, including items | `404` when that id does not exist |

`201 Created` is the usual success status for a `POST` that creates a resource. `HttpClient` treats any `2xx` as success, so the UI can read the new `id` from the body.

## Catch the custom exceptions

`OrderService` throws `InvalidOrderException` when checkout is rejected. Catch that in `POST /api/orders` and return `400`.

`OrderService` throws `OrderNotFoundException` when the order id is missing. Catch that in `GET /api/orders/{id}` and return `404`.

Call the service inside `try`. Catch the custom exception in this controller. Do not add a global handler class. An uncaught exception becomes `500`, and checkout cannot show the real problem.

## Tasks

- [ ] Create `OrderController`.
- [ ] Inject `OrderService`. Do not inject the repositories.
- [ ] Add `POST /api/orders`.
- [ ] Accept JSON with `customerName`, `email`, `address`, and `items`. Each item has `productId` and `quantity`.
- [ ] Return status `201` and the saved order, including `id`.
- [ ] Catch `InvalidOrderException` and return `400`.
- [ ] Add `GET /api/orders/{id}` that returns status `200` and the order.
- [ ] Catch `OrderNotFoundException` and return `404`.

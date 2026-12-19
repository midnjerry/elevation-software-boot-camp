# Order controller

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Ui["Angular UI"]:::ui
  Controller["OrderController"]:::backend
  Service["OrderService"]:::backend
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

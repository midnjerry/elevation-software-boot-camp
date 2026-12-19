# Order controller

The controller accepts the checkout request and asks `OrderService` to place or load the order.

## Tasks

- [ ] Create `OrderController`.
- [ ] Inject `OrderService`. Do not inject the repositories.
- [ ] Add `POST /api/orders`.
- [ ] Accept JSON with `customerName`, `email`, `address`, and `items`. Each item has `productId` and `quantity`.
- [ ] Return the saved order, including `id`.
- [ ] Return 400 when the service rejects the order.
- [ ] Add `GET /api/orders/{id}`.
- [ ] Return 404 when the order does not exist.

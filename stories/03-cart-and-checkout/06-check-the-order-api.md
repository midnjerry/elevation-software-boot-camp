# Check the order API

## Tasks

- [ ] `POST /api/orders` with a valid body creates an order and returns an id.
- [ ] `GET /api/orders/{id}` returns that order.
- [ ] `GET /api/orders/999` returns 404.
- [ ] A quantity above stock is rejected.
- [ ] After a successful order, `GET /api/products/{id}` shows the reduced stock.

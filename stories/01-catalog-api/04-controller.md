# Product controller

The controller is the HTTP door. It should stay thin: read the request, call the service, return JSON.

## Tasks

- [ ] Create `ProductController`.
- [ ] Inject `ProductService`. Do not inject `ProductRepository`.
- [ ] Add `GET /api/products` that returns the product list.
- [ ] Add `GET /api/products/{id}` that returns one product.
- [ ] Return HTTP 404 when the service cannot find that id.
- [ ] Return JSON with `id`, `name`, `description`, `price`, `stock`, and `imageUrl`.

You can return the `Product` entity, or a response class with the same fields. Either is fine if the UI can read those names.

# Product controller writes

## Tasks

- [ ] Add `POST /api/products` on `ProductController`. Call the service create method. Return the saved product.
- [ ] Add `PUT /api/products/{id}`. Call the service update method. Return the saved product.
- [ ] Add `DELETE /api/products/{id}`. Call the service delete method.
- [ ] Return 400 when the service rejects the fields.
- [ ] Return 404 when the id does not match a product.
- [ ] Keep the controller free of repository calls.

Accept JSON with `name`, `description`, `price`, `stock`, and `imageUrl`. The create body does not need an id. The database assigns it.

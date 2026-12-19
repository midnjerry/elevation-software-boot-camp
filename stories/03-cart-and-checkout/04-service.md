# Order service

The service places the order. This is the class that checks stock, computes totals, and writes the rows.

## Tasks

- [ ] Create `OrderService`.
- [ ] Inject the order repository, the product repository, and any item repository you created.
- [ ] Add a method that accepts name, email, address, and the cart lines: product id and quantity.
- [ ] Reject the order when name, email, or address is blank.
- [ ] Reject the order when there are no items.
- [ ] Load each product. Reject the order when a product is missing or quantity is above stock.
- [ ] Compute each line total from the current product price and quantity.
- [ ] Compute the order total from the line totals.
- [ ] Save the order and its items.
- [ ] Reduce each product's stock by the quantity ordered.
- [ ] Return the saved order, including its new id.
- [ ] Add a method that returns one order by id, including items.
- [ ] If that id is missing, fail in a way the controller can turn into 404.

Do this work in one service call so a failed order does not leave stock half-updated. `@Transactional` on the service method is the usual way to do that.

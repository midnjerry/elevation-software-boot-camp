# Order entities

An order has shipping details and a total. Each order item points at one product and stores the quantity and the price at checkout.

## Tasks

- [ ] Create `StoreOrder` with id, customer name, email, address, and total.
- [ ] Create `OrderItem` with id, order, product, quantity, and price.
- [ ] Map the relationships so one order has many items.
- [ ] Keep the product id on the item. Also save the price on the item, so a later product price change does not rewrite old orders.

Use `StoreOrder` for the entity name. `Order` is a reserved word in SQL.

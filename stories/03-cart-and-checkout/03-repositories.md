# Order repositories

The repositories load and save order rows. Checkout rules do not belong here.

## Tasks

- [ ] Create `OrderRepository` extending `JpaRepository<StoreOrder, Long>`.
- [ ] Create `OrderItemRepository` if you save items separately. If `StoreOrder` cascades its items, the order repository may be enough.
- [ ] Keep repositories free of checkout rules.

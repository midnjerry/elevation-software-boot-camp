# Order confirmation page

Match `wireframes/order-confirmation.md`.

This page component is the landing screen for `/orders/:id`. The router supplies the id. The page asks the order API service for that order and subscribes to the Observable.

## Tasks

- [ ] Create an order confirmation page component and add `{ path: 'orders/:id', component: ... }` in `app.routes.ts`.
- [ ] Read `:id` from the route and subscribe to the order API service.
- [ ] Show the order number, items, total, and shipping details.
- [ ] **Continue shopping** opens `/products` with the router.
- [ ] If the Observable errors with 404, say the order was not found and offer a way back to `/products`.
- [ ] Use the shared store header on this page.

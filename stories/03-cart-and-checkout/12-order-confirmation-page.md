# Order confirmation page

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Order confirmation page"]:::here
  Shared["Store header"]:::rest
  Service["Order API service"]:::rest
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Match `wireframes/order-confirmation.md`.

This page component is the landing screen for `/orders/:id`. The router supplies the id. The page asks the order API service for that order and subscribes to the Observable.

## Component files

- TypeScript reads `:id` from the route and stores the order or the not-found state.
- HTML shows the header, order number, items, total, shipping details, and **Continue shopping**. Use `@if` for not found.
- CSS styles this confirmation layout in the page CSS file.

This page uses `GET /api/orders/{id}`. Reloading the page reads the same order again. It does not place another order. A `404` arrives as an error on the Observable. If a missing order returns `500`, the controller did not catch `OrderNotFoundException`.

## Tasks

- [ ] Create an order confirmation page component and add `{ path: 'orders/:id', component: ... }` in `app.routes.ts`.
- [ ] Read `:id` from the route and subscribe to the order API service.
- [ ] Show the order number, items, total, and shipping details.
- [ ] **Continue shopping** opens `/products` with the router.
- [ ] If the Observable errors with 404, say the order was not found and offer a way back to `/products`.
- [ ] Use the shared store header on this page.

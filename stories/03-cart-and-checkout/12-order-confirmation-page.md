# Order confirmation page

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Order confirmation page"]:::ui
  Shared["Store header"]:::ui
  Service["Order API service"]:::ui
  Api["Controllers"]:::backend
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Page current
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

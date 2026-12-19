# Cart page

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Cart page"]:::ui
  Shared["Store header"]:::ui
  Service["Cart service"]:::ui
  Api["No API yet"]:::ui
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

Match `wireframes/cart.md`.

This page component is the landing screen for `/cart`. It reads items from the cart service. It does not load the cart from the API in this story.

## Component files

- TypeScript injects the cart service, reads the items, and calls the service when quantity changes or an item is removed.
- HTML shows the header, each cart line, the order total, the empty-cart message, and **Checkout**. Use `@if` for the empty state. Quantity and **Remove** call methods on the class. **Checkout** uses `routerLink` to `/checkout`.
- CSS styles the cart rows in this page's CSS file.

## Tasks

- [ ] Create a cart page component and add `{ path: 'cart', component: ... }` in `app.routes.ts`.
- [ ] Inject the cart service and read its items.
- [ ] Show image, name, price, quantity, and line total.
- [ ] Changing quantity updates the cart service, the line total, and the order total.
- [ ] **Remove** deletes that item.
- [ ] Show an empty cart message and a way back to `/products`.
- [ ] **Checkout** opens `/checkout` with the router. Disable it while the cart is empty.
- [ ] Use the shared store header on this page.

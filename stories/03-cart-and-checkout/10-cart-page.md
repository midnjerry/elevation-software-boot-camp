# Cart page

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Cart page"]:::here
  Shared["Store header"]:::rest
  Service["Cart service"]:::rest
  Api["No API yet"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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

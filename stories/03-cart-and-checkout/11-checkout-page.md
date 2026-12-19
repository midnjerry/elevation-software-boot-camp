# Checkout page

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Checkout page"]:::ui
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

Match `wireframes/checkout.md`.

This page component is the landing screen for `/checkout`. Place order calls the order API service and subscribes to the Observable. On success, the router opens `/orders/:id`.

## Component files

- TypeScript holds the name, email, and address fields, validates them, and subscribes to the place-order Observable.
- HTML shows the header, the form, the cart summary, field errors, **Place order**, and **Back to cart**. Bind each field to the class. Show a field problem next to that field.
- CSS styles the form and the summary in this page's CSS file.

`POST /api/orders` is not idempotent. Disable **Place order** while the request is in flight so a second click does not create a second order. A `400` arrives as an error on the Observable. Stay on this page and show that error.

## Tasks

- [ ] Create a checkout page component and add `{ path: 'checkout', component: ... }` in `app.routes.ts`.
- [ ] If the cart is empty, use the router to send the shopper back to `/cart`.
- [ ] Show name, email, and address fields.
- [ ] Show the cart items and total beside the form.
- [ ] Require name, email, and address. Show the problem next to the field.
- [ ] **Place order** calls the order API service with the form and the cart items, then subscribes to the Observable.
- [ ] On success, clear the cart and open `/orders/:id` with the new id.
- [ ] On error, stay on checkout and show the error.
- [ ] **Back to cart** opens `/cart` and places nothing.
- [ ] Use the shared store header on this page.

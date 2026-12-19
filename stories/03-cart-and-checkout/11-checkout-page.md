# Checkout page

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Checkout page"]:::here
  Shared["Store header"]:::rest
  Service["Order API service"]:::rest
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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

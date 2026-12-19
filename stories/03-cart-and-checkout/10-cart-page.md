# Cart page

Match `wireframes/cart.md`.

This page component is the landing screen for `/cart`. It reads items from the cart service. It does not load the cart from the API in this story.

## Tasks

- [ ] Create a cart page component and add `{ path: 'cart', component: ... }` in `app.routes.ts`.
- [ ] Inject the cart service and read its items.
- [ ] Show image, name, price, quantity, and line total.
- [ ] Changing quantity updates the cart service, the line total, and the order total.
- [ ] **Remove** deletes that item.
- [ ] Show an empty cart message and a way back to `/products`.
- [ ] **Checkout** opens `/checkout` with the router. Disable it while the cart is empty.
- [ ] Use the shared store header on this page.

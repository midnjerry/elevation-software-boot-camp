# Checkout page

Match `wireframes/checkout.md`.

This page component is the landing screen for `/checkout`. Place order calls the order API service and subscribes to the Observable. On success, the router opens `/orders/:id`.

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

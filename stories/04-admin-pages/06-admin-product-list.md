# Admin product list

Match `wireframes/admin-products.md`.

This page component is the landing screen for `/admin/products`. It loads products through the product API service and subscribes to the Observable.

## Tasks

- [ ] Create an admin products page component and add `{ path: 'admin/products', component: ... }` in `app.routes.ts`.
- [ ] Load products from the product API service and subscribe to the Observable.
- [ ] Show image, name, price, stock, **Edit**, and **Delete**.
- [ ] Add a search field that filters by product name as the admin types. Filtering the loaded list in the page is enough.
- [ ] Show an empty list message when there are no products.
- [ ] Show a no-matches message when search finds nothing.
- [ ] **Add product** opens `/admin/products/new` with the router.
- [ ] **Edit** opens `/admin/products/:id` with the router.
- [ ] **Delete** opens a confirmation on this page.
- [ ] Confirm subscribes to the delete Observable, then reloads the list.
- [ ] Cancel closes the confirmation and leaves the product in place.

# Edit product page

Match `wireframes/admin-product-edit.md`.

This page component is the landing screen for `/admin/products/:id`. The router supplies the id. The page loads that product through the product API service and subscribes to the Observable.

## Tasks

- [ ] Create an edit product page component and add `{ path: 'admin/products/:id', component: ... }` in `app.routes.ts`.
- [ ] Read `:id` from the route and subscribe to the product load call.
- [ ] Fill every field with the current values.
- [ ] Show the current image under the image field.
- [ ] Use the same validation as the add page.
- [ ] **Save** subscribes to the update call and opens `/admin/products`.
- [ ] **Cancel** opens `/admin/products` and leaves the product unchanged.
- [ ] If the load Observable errors with 404, say the product was not found and offer a way back to the list.

# Add product page

Match `wireframes/admin-product-new.md`.

This page component is the landing screen for `/admin/products/new`. Save subscribes to the create Observable, then the router returns to the list.

## Tasks

- [ ] Create an add product page component and add `{ path: 'admin/products/new', component: ... }` in `app.routes.ts`.
- [ ] Start with empty fields: name, description, price, stock, image.
- [ ] Show an image preview when an image path or URL is entered.
- [ ] Block **Save** until name, price, and stock are valid. Show the problem next to the field.
- [ ] **Save** subscribes to the create call and opens `/admin/products`.
- [ ] **Cancel** opens `/admin/products` and creates nothing.

Put `admin/products/new` in the route table before `admin/products/:id`, or the router will treat `new` as an id.

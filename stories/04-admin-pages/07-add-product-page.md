# Add product page

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Add product page"]:::here
  Shared["Shared component"]:::rest
  Service["Product API service"]:::rest
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Match `wireframes/admin-product-new.md`.

This page component is the landing screen for `/admin/products/new`. Save subscribes to the create Observable, then the router returns to the list.

## Component files

- TypeScript holds the empty fields, validates name, price, and stock, and subscribes to the create call.
- HTML shows the form, the image preview, field errors, **Save**, and **Cancel**. Bind each field to the class. Show a field problem next to that field.
- CSS styles this form in the page CSS file.

`POST /api/products` is not idempotent. Disable **Save** while the request is in flight so a second click does not create a second product. A `400` arrives as an error on the Observable. Stay on this page and show that error.

## Tasks

- [ ] Create an add product page component and add `{ path: 'admin/products/new', component: ... }` in `app.routes.ts`.
- [ ] Start with empty fields: name, description, price, stock, image.
- [ ] Show an image preview when an image path or URL is entered.
- [ ] Block **Save** until name, price, and stock are valid. Show the problem next to the field.
- [ ] **Save** subscribes to the create call and opens `/admin/products`.
- [ ] **Cancel** opens `/admin/products` and creates nothing.

Put `admin/products/new` in the route table before `admin/products/:id`, or the router will treat `new` as an id.

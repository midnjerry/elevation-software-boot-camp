# Add product page

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Add product page"]:::ui
  Shared["Shared component"]:::ui
  Service["Product API service"]:::ui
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

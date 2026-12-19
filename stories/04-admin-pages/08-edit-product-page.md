# Edit product page

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Edit product page"]:::here
  Shared["Shared component"]:::rest
  Service["Product API service"]:::rest
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Match `wireframes/admin-product-edit.md`.

This page component is the landing screen for `/admin/products/:id`. The router supplies the id. The page loads that product through the product API service and subscribes to the Observable.

## Component files

- TypeScript reads `:id`, loads the product, fills the fields, validates them, and subscribes to the update call.
- HTML shows the form, the current image, field errors, **Save**, **Cancel**, and the not-found state. Use `@if` for not found.
- CSS styles this form in the page CSS file.

Load uses `GET /api/products/{id}`. Save uses `PUT /api/products/{id}`. `PUT` is idempotent: saving the same values twice leaves that product the same. A load `404` arrives as an error on the Observable. A `500` means the controller did not catch the custom exception.

## Tasks

- [ ] Create an edit product page component and add `{ path: 'admin/products/:id', component: ... }` in `app.routes.ts`.
- [ ] Read `:id` from the route and subscribe to the product load call.
- [ ] Fill every field with the current values.
- [ ] Show the current image under the image field.
- [ ] Use the same validation as the add page.
- [ ] **Save** subscribes to the update call and opens `/admin/products`.
- [ ] **Cancel** opens `/admin/products` and leaves the product unchanged.
- [ ] If the load Observable errors with 404, say the product was not found and offer a way back to the list.

# Admin product list

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Admin product list"]:::here
  Shared["Shared component"]:::rest
  Service["Product API service"]:::rest
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Match `wireframes/admin-products.md`.

This page component is the landing screen for `/admin/products`. It loads products through the product API service and subscribes to the Observable.

## Component files

- TypeScript loads the list, filters it by the search text, and holds the delete confirmation state. Confirm subscribes to the delete Observable, then reloads the list.
- HTML shows the search field, **Add product**, the product rows, **Edit**, **Delete**, and the confirmation. Use `@if` for the empty list, no matches, and the confirmation. **Add product** and **Edit** use `routerLink`.
- CSS styles the admin list in this page's CSS file.

Delete calls `DELETE /api/products/{id}`. After `204`, reload the list so the removed product disappears.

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

# Admin product list

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Admin product list"]:::ui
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

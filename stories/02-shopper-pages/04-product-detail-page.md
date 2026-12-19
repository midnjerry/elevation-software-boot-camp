# Product detail page

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Product detail page"]:::ui
  Shared["Store header"]:::ui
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

Match `wireframes/product-detail.md`.

This page component is the landing screen for `/products/:id`. The router puts the id in the route. The page reads that id, asks the product service for one product, and subscribes to the Observable.

## Component files

Use the same three-file shape as the catalog page.

- TypeScript reads `:id` from the route, stores the product or the not-found state, and keeps the quantity between 1 and stock.
- HTML shows the header, image, name, price, description, stock, quantity field, and **Add to cart**. Use `@if` for out of stock and for not found. **Back to products** uses `routerLink`.
- CSS styles this detail layout in the page CSS file.

A `404` from `GET /api/products/{id}` arrives as an error on the Observable. The TypeScript class reads `error.status`. If the status is `404`, the HTML shows the not-found state. If the status is `0`, the API could not be reached, and the page should say that instead of "not found." If the API returns `500` for a missing id, the controller did not catch `ProductNotFoundException`, and this page cannot tell not-found from a crash.

## Tasks

- [ ] Create a product detail page component under `ui/src/app/pages/`.
- [ ] Add `{ path: 'products/:id', component: ... }` in `app.routes.ts`.
- [ ] Inject the activated route and read `:id`.
- [ ] Call the product API service for that id and subscribe to the Observable.
- [ ] Show image, name, price, description, and stock.
- [ ] Add a quantity field that starts at 1.
- [ ] Do not let quantity go below 1 or above stock.
- [ ] Add an **Add to cart** button. It can stay inactive until the cart story, or you can wire it after the cart service exists.
- [ ] If stock is 0, hide **Add to cart** and say the product is out of stock.
- [ ] If the Observable errors with 404, say the product was not found and offer a way back to `/products`.
- [ ] Add **Back to products**, which opens `/products` with the router.

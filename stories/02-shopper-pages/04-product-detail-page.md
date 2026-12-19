# Product detail page

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Product detail page"]:::here
  Shared["Store header"]:::rest
  Service["Product API service"]:::rest
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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

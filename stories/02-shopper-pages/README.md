# Story: Shopper pages

Build the catalog and product detail pages. Match `wireframes/products.md` and `wireframes/product-detail.md`.

Finish the catalog API story first. These pages read products from your local API.

Each shopper screen is a page component. The router shows that component for its URL. The page asks a service for products. The service returns an Observable. The shared header is a component used by more than one page.

Each component you create has HTML, CSS, and TypeScript. The TypeScript class holds the data and the methods. The HTML shows that data. The CSS styles that screen. The product API service is TypeScript only.

## Tasks

1. [Product API service](01-product-api-service.md)
2. [Shared store header](02-store-header.md)
3. [Catalog page](03-catalog-page.md)
4. [Product detail page](04-product-detail-page.md)
5. [Check the pages](05-check-the-pages.md)
6. [Shopper page tests](06-tests.md)

## Done when

- The product API service is the only UI class that calls the product endpoints.
- `/products` shows the catalog from the API.
- `/products/:id` shows that product.
- An unknown product id shows the not-found state.
- The header cart count is visible.
- The shopper page tests in this story pass.

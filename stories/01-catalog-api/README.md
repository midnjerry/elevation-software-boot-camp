# Story: Catalog API

Build the product table and the read API the shopper pages will call. Do the layers in order: entity, repository, service, controller, then seed data.

The shopper pages only need reads for now. Admin writes come in the admin story, on these same classes.

These reads are REST `GET` endpoints. `GET` is safe and idempotent: it returns data and does not change the database. The controller task lists the expected status and JSON for each call.

When a product id is missing, `ProductService` throws `ProductNotFoundException`. `ProductController` catches that exception and returns `404`. Do not let it escape, or the API returns `500`.

## Tasks

1. [Product entity](01-entity.md)
2. [Product repository](02-repository.md)
3. [Product service](03-service.md)
4. [Product controller](04-controller.md)
5. [Seed data](05-seed-data.md)
6. [Check the API](06-check-the-api.md)
7. [Catalog API tests](07-tests.md)

## Done when

- Controller, service, and repository are separate classes.
- The controller does not call the repository.
- The product list endpoint returns all 10 seed products.
- The product detail endpoint returns one product.
- An unknown id returns 404.
- Restarting the backend does not duplicate the seed products.
- The catalog tests in this story pass.

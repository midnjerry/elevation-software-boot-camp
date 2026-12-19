# Product API service writes

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Admin pages"]:::rest
  Shared["Shared component"]:::rest
  Service["Product API service"]:::here
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Add write methods to the same product service the shopper pages use. Do not create a second product service for admin.

This service is still TypeScript only. It has no HTML and no CSS.

`POST`, `PUT`, and `DELETE` also return Observables. The add, edit, and list pages subscribe to those calls.

A successful create returns `201` and the saved product. A successful update returns `200` and the saved product. A successful delete returns `204` with an empty body, so the delete Observable completes with no product JSON. A second delete of the same id also returns `204`. `400` and `404` arrive as errors on the Observable. Status `0` means the API could not be reached.

## Tasks

- [ ] Add a method that posts a new product and returns an Observable of the saved product.
- [ ] Add a method that puts an updated product and returns an Observable of the saved product.
- [ ] Add a method that deletes a product by id and returns an Observable.
- [ ] Keep using `http://localhost:8080`.

# Product service

You are working on the highlighted piece.

```mermaid
flowchart LR
  Ui["Angular UI"]:::rest
  Controller["Controller"]:::rest
  Service["ProductService"]:::here
  Repo["ProductRepository"]:::rest
  Entity["Entity"]:::rest
  Db[("Database")]:::rest
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

The service is where catalog rules live. The controller asks the service. The service asks the repository.

## When the product is missing

If `findById` finds no row, the service should throw a custom exception. Create a class such as `ProductNotFoundException`. The name tells the next reader what failed.

Throw that exception from the service. Do not return `null`, and do not invent an empty product. The controller will catch the exception and return `404`.

The service does not mention `404`. That number is an HTTP status, and the controller owns HTTP.

## Tasks

- [ ] Create `ProductService`.
- [ ] Inject `ProductRepository` into the service.
- [ ] Add a method that returns every product.
- [ ] Add a method that returns one product by id.
- [ ] Create `ProductNotFoundException`.
- [ ] If the id is missing, throw `ProductNotFoundException`. Do not return a fake empty product.

The service should not use `HttpServletRequest`, `@GetMapping`, or other web annotations.

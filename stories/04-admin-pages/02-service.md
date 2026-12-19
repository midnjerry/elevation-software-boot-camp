# Product service writes

You are working on the highlighted piece.

```mermaid
flowchart LR
  Ui["Angular UI"]:::rest
  Controller["ProductController"]:::rest
  Service["ProductService"]:::here
  Repo["ProductRepository"]:::rest
  Entity["Entity"]:::rest
  Db[("Database")]:::rest
  Ui --> Controller --> Service --> Repo --> Entity --> Db
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

The service decides whether a write is allowed, then asks the repository to save or delete.

Create inserts a new row, so two successful creates make two products. Update changes the existing row, so sending the same values twice leaves that product the same.

Delete is idempotent. The first delete removes the row. A second delete of the same id finds nothing left to remove, and that is still success. The product stays gone. Do not throw `ProductNotFoundException` on delete just because the row is already missing.

If the product is on an order, the database may refuse the delete because `OrderItem` still points at it. Throw `InvalidProductException` in that case, so the controller can return `400` instead of `500`.

## Tasks

- [ ] Add a create method on `ProductService`.
- [ ] Add an update method that takes the id and the new field values.
- [ ] Add a delete method that takes the id.
- [ ] Create `InvalidProductException` if you do not already have it.
- [ ] Require a name. If the name is blank, throw `InvalidProductException`.
- [ ] Require price to be zero or more. If it is not, throw `InvalidProductException`.
- [ ] Require stock to be a whole number, zero or more. If it is not, throw `InvalidProductException`.
- [ ] Description and image URL may be empty.
- [ ] If update cannot find the id, throw `ProductNotFoundException`.
- [ ] If delete cannot find the id, treat that as already deleted. Do not throw.
- [ ] If delete cannot remove the product because an order still uses it, throw `InvalidProductException`.
- [ ] On update, change the existing row. Do not insert a second product with a new id.

The service throws the custom exception. The controller catches it and returns `400` or `404`.

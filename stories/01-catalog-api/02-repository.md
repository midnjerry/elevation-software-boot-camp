# Product repository

The repository is the only class that talks to the product table. Spring Data JPA writes the common queries for you.

## Tasks

- [ ] Create `ProductRepository`.
- [ ] Make it an interface that extends `JpaRepository<Product, Long>`.
- [ ] Do not add query methods unless you need one. `findAll()` and `findById()` are already included.

You should not write SQL for this task. If the repository is doing validation or HTTP work, that logic belongs in the service or controller.

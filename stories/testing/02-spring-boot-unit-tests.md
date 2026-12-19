# Spring Boot unit tests

You are working on the highlighted piece.

```mermaid
flowchart LR
  Test["Unit test"]:::rest
  Service["Service"]:::here
  Fake["Fake repository"]:::rest
  Test --> Service --> Fake
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Unit tests are the wide base of the triangle. Test one class. Replace the next layer with a fake.

A service unit test calls `ProductService` or `OrderService` with a fake repository. It does not start the web server and it does not need a real database.

## What to test

- [ ] `ProductService` returns every product from the repository.
- [ ] `ProductService` throws `ProductNotFoundException` when an id is missing.
- [ ] Create and update throw `InvalidProductException` for a blank name, a negative price, and a stock value that is not a whole number.
- [ ] Delete of a missing id does not throw. A second delete is still success.
- [ ] Update changes the existing product. It does not create a second one.
- [ ] `OrderService` throws `InvalidOrderException` for a blank name, email, or address.
- [ ] `OrderService` throws `InvalidOrderException` for an empty cart and a quantity above stock.
- [ ] `OrderService` throws `OrderNotFoundException` when the order id is missing.
- [ ] `OrderService` saves the line price and reduces stock.
- [ ] If you add authentication, test that a wrong password throws `LoginFailedException`, and that a bad cart quantity throws `InvalidCartException`.

## How

- [ ] Put tests under `backend/src/test/java`, next to the class they cover.
- [ ] Use JUnit 5.
- [ ] Use Mockito, or a hand-written fake, for the repository.
- [ ] Do not use `@SpringBootTest` for these tests. That starts the whole application and belongs in the smaller integration layer.

A service unit test checks that the custom exception is thrown. It does not check the HTTP status. The controller turns that exception into `400`, `404`, or `401`.

A test name should say the rule, for example `rejectsOrderWhenQuantityExceedsStock`.

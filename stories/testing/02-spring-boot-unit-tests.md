# Spring Boot unit tests

Unit tests are the wide base of the triangle. Test one class. Replace the next layer with a fake.

A service unit test calls `ProductService` or `OrderService` with a fake repository. It does not start the web server and it does not need a real database.

## What to test

- [ ] `ProductService` returns every product from the repository.
- [ ] `ProductService` fails when an id is missing.
- [ ] Create, update, and delete reject a blank name, a negative price, and a stock value that is not a whole number.
- [ ] Update changes the existing product. It does not create a second one.
- [ ] `OrderService` rejects a blank name, email, or address.
- [ ] `OrderService` rejects an empty cart and a quantity above stock.
- [ ] `OrderService` saves the line price and reduces stock.
- [ ] If you add authentication, test a wrong password and an admin-only decision in the auth or product service.

## How

- [ ] Put tests under `backend/src/test/java`, next to the class they cover.
- [ ] Use JUnit 5.
- [ ] Use Mockito, or a hand-written fake, for the repository.
- [ ] Do not use `@SpringBootTest` for these tests. That starts the whole application and belongs in the smaller integration layer.

A test name should say the rule, for example `rejectsOrderWhenQuantityExceedsStock`.

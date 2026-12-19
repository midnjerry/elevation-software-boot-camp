# Angular unit tests

UI unit tests are also part of the wide base. Test a page component or a service by itself. Do not start the real backend.

`app.spec.ts` shows the pattern: `TestBed` creates the component, then the test checks what it renders.

## Services

- [ ] Test the product API service with a fake `HttpClient`. A list call emits the product array. A missing product emits an error.
- [ ] Test the order API service the same way for place order and load order.
- [ ] Test the cart service without HTTP: add, change quantity, block a quantity above stock, remove, clear, and total.
- [ ] If you add authentication, test that the auth service stores the token after login and clears it on logout.

A service that calls `HttpClient` returns an Observable. In the test, subscribe to that Observable, or use the test helper Angular provides, and assert the emitted value or error.

## Page components

- [ ] The products page shows the products emitted by a fake product service.
- [ ] The products page shows the empty and error states.
- [ ] The product detail page shows one product, blocks quantity above stock, and shows not found on an error.
- [ ] The cart page shows line totals and disables checkout when the cart is empty.
- [ ] The checkout page shows a field error and does not place an order until name, email, and address are valid.
- [ ] The admin list filters by name and asks before delete.
- [ ] The add and edit pages block save until name, price, and stock are valid.

Give the page a fake service. Do not let the test call `http://localhost:8080`.

Put each test next to the file it covers, named `*.spec.ts`, the same way `app.spec.ts` sits next to `app.ts`.

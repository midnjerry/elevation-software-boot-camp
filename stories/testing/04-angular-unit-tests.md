# Angular unit tests

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Test["Angular unit test"]:::ui
  Page["Page component"]:::ui
  Service["UI service"]:::ui
  Fake["Fake HttpClient or service"]:::ui
  Test --> Page --> Service --> Fake
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Page current
  class Service current
```

UI unit tests are also part of the wide base. Test a page component or a service by itself. Do not start the real backend.

`app.spec.ts` shows the pattern: `TestBed` creates the component, then the test checks what it renders.

A page test can check the TypeScript state and the HTML the template shows. Give the page a fake service. The CSS file does not need its own unit test.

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

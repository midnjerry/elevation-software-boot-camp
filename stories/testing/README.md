# Development process: tests

Write tests as you build each story. Run them before you call a story done. A page that looks right in the browser can still be broken. Tests catch that without clicking through every screen.

Bruno and the browser are still useful. They are not a substitute for the test suites.

## The test triangle

Most tests should be small and fast. A few should exercise the pieces together. Almost none should drive the whole app in a browser.

```text
          /  \
         / E2E \          few browser checks
        /--------\
       /          \
      / integration \     some API and database checks
     /----------------\
    /                  \
   /     unit tests     \  most of the tests
  /----------------------\
```

| Layer | What it checks | How many | How you run it |
| --- | --- | --- | --- |
| Unit | One class. Services, page components, and cart rules. Dependencies are fakes. | Most | `./gradlew test` and `npm test` |
| Integration | Controller, service, and database together, or a controller through MockMvc. | Some | The same Spring Boot test command |
| End to end | A person uses the running UI and API. | Few | Browser and Bruno |

Start at the bottom. A stock rule belongs in a unit test of `ProductService` or `OrderService`, not in a browser script. A route, a status code, and a JSON response belong in a smaller set of MockMvc tests. Use the browser and Bruno to confirm the story once, not to recheck every validation rule.

A MockMvc test should assert the expected REST return: `200`, `201`, `204`, `400`, `401`, or `404`. An Angular page test can check the TypeScript state and the HTML the template shows.

Each story also has its own test tasks. Do those tasks as part of the story. This folder is the shared explanation of the triangle and the commands.

## Tasks

1. [Run the test suites](01-run-the-suites.md)
2. [Spring Boot unit tests](02-spring-boot-unit-tests.md)
3. [Spring Boot integration tests](03-spring-boot-integration-tests.md)
4. [Angular unit tests](04-angular-unit-tests.md)
5. [What not to automate](05-what-not-to-automate.md)

## Done when

- After each story, both test suites pass.
- New service rules have unit tests.
- New page behavior has Angular unit tests.
- New API routes have a few integration tests.
- You do not rely on Bruno or the browser as the only check.

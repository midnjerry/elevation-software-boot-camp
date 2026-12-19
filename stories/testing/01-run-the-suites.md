# Run the test suites

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Dev["Developer"]:::third
  Boot["Spring Boot tests"]:::backend
  Ui["Angular tests"]:::ui
  Dev --> Boot
  Dev --> Ui
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Boot current
  class Ui current
```

Run tests before you move on from a story, and again before you push. A failing test means the story is not done.

## Spring Boot

From the `backend` folder:

```bash
./gradlew test
```

On Windows, use `gradlew.bat test`.

The existing tests are `ApplicationTests` and `SampleControllerTests`. Keep those passing.

## Angular

From the `ui` folder:

```bash
npm test
```

Angular runs the tests with Vitest. If the command stays open, it is watching for file changes. Press `q` or `Ctrl+C` after the tests pass.

To run them once and exit:

```bash
npx ng test --watch=false
```

The existing UI test is `app.spec.ts`. Keep that passing. It checks that the starter app still renders `Hello, ui`.

## Tasks

- [ ] Run the backend tests and confirm they pass.
- [ ] Run the UI tests and confirm they pass.
- [ ] After each story, run both suites again.
- [ ] Do not push a story while either suite is failing.

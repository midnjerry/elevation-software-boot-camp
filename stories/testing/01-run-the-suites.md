# Run the test suites

You are working on the highlighted piece.

```mermaid
flowchart LR
  Dev["Developer"]:::rest
  Boot["Spring Boot tests"]:::here
  Ui["Angular tests"]:::here
  Dev --> Boot
  Dev --> Ui
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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

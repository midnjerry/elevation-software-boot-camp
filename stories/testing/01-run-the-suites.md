# Run the test suites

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

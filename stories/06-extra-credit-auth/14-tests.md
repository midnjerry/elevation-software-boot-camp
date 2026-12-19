# Authentication tests

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Test["Auth tests"]:::backend
  Service["AuthService and CartService"]:::backend
  Api["Login and cart routes"]:::backend
  Test --> Service
  Test --> Api
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Test current
```

Do this task only if you are doing the authentication story.

## Tasks

- [ ] Unit test that a wrong password throws `LoginFailedException`.
- [ ] Unit test that a bad saved-cart quantity throws `InvalidCartException`.
- [ ] MockMvc test that login returns a token, and that a product write without an admin token is rejected.
- [ ] Test that the UI auth service stores the token after login and clears it on logout.
- [ ] Run `./gradlew test` and `npm test`.

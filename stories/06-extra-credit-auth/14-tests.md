# Authentication tests

You are working on the highlighted piece.

```mermaid
flowchart LR
  Test["Auth tests"]:::here
  Service["AuthService and CartService"]:::rest
  Api["Login and cart routes"]:::rest
  Test --> Service
  Test --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

Do this task only if you are doing the authentication story.

## Tasks

- [ ] Unit test that a wrong password throws `LoginFailedException`.
- [ ] Unit test that a bad saved-cart quantity throws `InvalidCartException`.
- [ ] MockMvc test that login returns a token, and that a product write without an admin token is rejected.
- [ ] Test that the UI auth service stores the token after login and clears it on logout.
- [ ] Run `./gradlew test` and `npm test`.

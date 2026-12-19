# Shared header

You are working on the highlighted piece.

```mermaid
flowchart LR
  Router["Router"]:::rest
  Page["Page component"]:::rest
  Shared["Store header"]:::here
  Service["UI service"]:::rest
  Api["Spring Boot API"]:::rest
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

The store header is a shared component. On a phone it has to wrap or stack. Cart count, Login, and Account must stay reachable.

Make these changes in the header CSS file. The header HTML and TypeScript can stay as they are, unless a class name is needed for the narrow layout.

## Tasks

- [ ] Let the header wrap on a narrow screen.
- [ ] Keep **Products**, **Cart**, and the cart count visible.
- [ ] If authentication is in place, keep **Login** or **Account** visible.
- [ ] Make each header link large enough to tap.
- [ ] Keep the desktop header on one row when there is room.

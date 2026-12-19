# Shared header

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Router["Router"]:::ui
  Page["Page component"]:::ui
  Shared["Store header"]:::ui
  Service["UI service"]:::ui
  Api["Controllers"]:::backend
  Router --> Page
  Page --> Shared
  Page --> Service --> Api
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Shared current
```

The store header is a shared component. On a phone it has to wrap or stack. Cart count, Login, and Account must stay reachable.

Make these changes in the header CSS file. The header HTML and TypeScript can stay as they are, unless a class name is needed for the narrow layout.

## Tasks

- [ ] Let the header wrap on a narrow screen.
- [ ] Keep **Products**, **Cart**, and the cart count visible.
- [ ] If authentication is in place, keep **Login** or **Account** visible.
- [ ] Make each header link large enough to tap.
- [ ] Keep the desktop header on one row when there is room.

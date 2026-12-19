# Check phone and desktop

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Phone["Phone width"]:::third
  Desktop["Desktop width"]:::third
  Page["Store pages"]:::ui
  Phone --> Page
  Desktop --> Page
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Phone current
  class Desktop current
```

Use the browser device toolbar, or a real phone. Check both a narrow width and a desktop width.

## Tasks

- [ ] Open `/products` at about 375px wide. Cards should fit without sideways scrolling.
- [ ] Open one product, add it to the cart, and open `/cart`.
- [ ] Open `/checkout` and confirm the form is usable.
- [ ] Open `/admin/products`, add, edit, and delete if those pages exist.
- [ ] If login exists, open `/login`, `/account`, and `/admin`.
- [ ] Repeat the same pages at a desktop width.
- [ ] Confirm `/` and `/api-check` still work.

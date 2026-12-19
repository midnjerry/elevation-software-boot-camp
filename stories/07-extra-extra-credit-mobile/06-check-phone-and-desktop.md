# Check phone and desktop

You are working on the highlighted piece.

```mermaid
flowchart LR
  Phone["Phone width"]:::here
  Desktop["Desktop width"]:::here
  Page["Store pages"]:::rest
  Phone --> Page
  Desktop --> Page
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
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

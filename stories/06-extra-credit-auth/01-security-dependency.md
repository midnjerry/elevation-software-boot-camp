# Security dependency

You are working on the piece with the thicker border. Blue is UI, green is backend, amber is database, and purple is a third-party tool such as the browser or Bruno.

```mermaid
flowchart LR
  Ui["Angular UI"]:::ui
  Security["Spring Security"]:::backend
  Controller["Controllers"]:::backend
  Ui --> Security --> Controller
  classDef ui fill:#bfdbfe,stroke:#1d4ed8,color:#1e3a8a
  classDef backend fill:#bbf7d0,stroke:#15803d,color:#14532d
  classDef database fill:#fde68a,stroke:#b45309,color:#78350f
  classDef third fill:#e9d5ff,stroke:#7e22ce,color:#581c87
  classDef current stroke-width:4px
  class Security current
```

## Tasks

- [ ] Add `spring-boot-starter-security` to `backend/build.gradle`.
- [ ] Create a `PasswordEncoder` bean that uses BCrypt.
- [ ] Do not store or log plain passwords.

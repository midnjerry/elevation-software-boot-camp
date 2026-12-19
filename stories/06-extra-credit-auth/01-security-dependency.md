# Security dependency

You are working on the highlighted piece.

```mermaid
flowchart LR
  Ui["Angular UI"]:::rest
  Security["Spring Security"]:::here
  Controller["Controllers"]:::rest
  Ui --> Security --> Controller
  classDef here fill:#f6c445,stroke:#8a5a00,stroke-width:3px,color:#1a1a1a
  classDef rest fill:#e7eef6,stroke:#64748b,color:#1a1a1a
```

## Tasks

- [ ] Add `spring-boot-starter-security` to `backend/build.gradle`.
- [ ] Create a `PasswordEncoder` bean that uses BCrypt.
- [ ] Do not store or log plain passwords.

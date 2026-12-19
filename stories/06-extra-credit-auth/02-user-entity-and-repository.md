# User entity and repository

## Tasks

- [ ] Create `AppUser`, or another name that is not the reserved word `User` if your database objects to it.
- [ ] Add id, email, password hash, and role.
- [ ] Use roles such as `ADMIN` and `SHOPPER`.
- [ ] Create `UserRepository` extending `JpaRepository`.
- [ ] Add a finder by email. Login needs that lookup.

The repository loads and saves users. Password checks belong in the auth service.

# Auth controller

## Tasks

- [ ] Create `AuthController`.
- [ ] Inject `AuthService`.
- [ ] Add `POST /api/login` with email and password.
- [ ] Return the token, email, and role on success.
- [ ] Return 401 when login fails.
- [ ] Add `GET /api/me` that returns the current user's email and role.
- [ ] Return 401 from `/api/me` when the token is missing or invalid.

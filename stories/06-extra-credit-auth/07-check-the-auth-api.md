# Check the auth API

## Tasks

- [ ] `POST /api/login` with the seed admin returns a token and `ADMIN`.
- [ ] A wrong password returns 401.
- [ ] `GET /api/me` with the token returns the admin email and role.
- [ ] `POST /api/products` without a token fails.
- [ ] `POST /api/products` with the admin token succeeds.
- [ ] `GET /api/products` still works with no token.

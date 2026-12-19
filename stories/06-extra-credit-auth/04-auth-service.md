# Auth service

## Tasks

- [ ] Create `AuthService`.
- [ ] Inject `UserRepository` and `PasswordEncoder`.
- [ ] Add a login method that loads the user by email and checks the password hash.
- [ ] If the email or password is wrong, fail without saying which one was wrong.
- [ ] If login succeeds, create a token the UI can send back later.
- [ ] Add a method that reads a token and returns the current user, or fails if the token is missing or invalid.
- [ ] A simple signed token is enough. JWT is fine. A random token stored in memory is also fine for this local exercise.

The service returns the user and token. It does not build the HTTP response.

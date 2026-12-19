# Story: Extra credit authentication

This story is optional. Add login so only an admin can change the catalog. Also add `/login`, `/account`, and `/admin`. Match `wireframes/login.md`, `wireframes/account.md`, and `wireframes/admin.md`.

When a user logs in, save that user's cart. A guest cart stays in the UI. A signed-in cart is stored on the API and comes back the next time that user signs in.

## How to do this for free, without hosting

Use Spring Security on the Spring Boot API you already run at `http://localhost:8080`.

- Store users in the same H2 or Postgres database as the store.
- Hash passwords with BCrypt. Do not store plain passwords.
- Seed one local admin user for the exercise.
- The Angular UI posts email and password to your local API.
- The API returns a token. The UI sends that token on admin writes and on saved-cart calls.
- Shopper pages stay public. Checkout can stay guest checkout.

Do not add Auth0, Firebase, Cognito, Okta, or any other hosted login service. Those need an outside account and a hosted identity site. This boot camp already has a local API, so login can live there.

The Netlify UI still calls your local backend. After Chrome Allow, login requests go to `http://localhost:8080` the same way product requests do.

Use the same layers as the rest of the backend:

```text
AuthController -> AuthService -> UserRepository -> user table
CartController -> CartService -> CartRepository -> cart tables
```

Spring Security sits in front of the controllers. It checks the token before an admin write reaches `ProductController`, and before a cart save reaches `CartController`.

Login, current user, and the saved cart are REST endpoints. A missing or invalid token returns `401`. `PUT /api/cart` is idempotent: sending the same items twice leaves the same saved cart. Login, account, and the admin panel are page components with HTML, CSS, and TypeScript.

`AuthService` throws `LoginFailedException` when the email or password is wrong. `AuthController` catches that and returns `401`. `CartService` throws `InvalidCartException` for a bad quantity. `CartController` catches that and returns `400`.

## Tasks

1. [Security dependency](01-security-dependency.md)
2. [User entity and repository](02-user-entity-and-repository.md)
3. [Seed users](03-seed-users.md)
4. [Auth service](04-auth-service.md)
5. [Auth controller](05-auth-controller.md)
6. [Security rules](06-security-rules.md)
7. [Check the auth API](07-check-the-auth-api.md)
8. [Saved cart API](08-saved-cart-api.md)
9. [Auth service in the UI](09-auth-ui-service.md)
10. [Save the cart after login](10-save-cart-after-login.md)
11. [Route guards](11-route-guards.md)
12. [Login, account, and admin panel](12-login-account-admin.md)
13. [Header](13-header.md)
14. [Authentication tests](14-tests.md)

## Done when

- Auth controller, service, and repository are separate classes.
- Cart controller, service, and repository are separate classes.
- A visitor can shop and place an order without logging in.
- A guest cart stays in the UI only.
- After login, the cart is saved automatically.
- Signing in again restores that user's saved cart.
- A signed-in user can open `/account` and see their email and role.
- An admin can open `/admin` and then manage products.
- A shopper cannot open the admin panel.
- Product writes without a valid admin token fail.
- Login still works from the Netlify branch site after Chrome Allow.
- No hosted authentication service is required.

# `/login`

The visitor signs in. This page is extra credit, with authentication.

```text
+--------------------------------------------------------------------------------+
|  Store                          Products              Cart (0)        Login    |
+--------------------------------------------------------------------------------+
|                                                                                |
|  Login                                                                         |
|                                                                                |
|  Email                                                                         |
|  [________________________________]                                            |
|                                                                                |
|  Password                                                                      |
|  [________________________________]                                            |
|                                                                                |
|  [ Sign in ]                                                                   |
|                                                                                |
+--------------------------------------------------------------------------------+
```

## What's expected

- Email and password are required.
- **Sign in** checks the local API. A match opens `/account`.
- A bad email or password stays on this page and shows an error.
- Shopper pages stay available without signing in.
- After sign-in, the header shows **Account** in place of **Login**.
- After sign-in, the current cart is saved for that user. If that user already had a saved cart, merge the two carts and cap each quantity at stock.

## Login error

```text
|  Email or password is wrong.                                                   |
```

# `/account`

The signed-in user sees their account. This page is extra credit, with authentication.

## Shopper

```text
+--------------------------------------------------------------------------------+
|  Store                          Products              Cart (0)      Account    |
+--------------------------------------------------------------------------------+
|                                                                                |
|  Account                                                                       |
|                                                                                |
|  Email     alex@example.com                                                    |
|  Role      Shopper                                                             |
|                                                                                |
|  [ Log out ]                                                                   |
|                                                                                |
+--------------------------------------------------------------------------------+
```

## Admin

An admin sees the same account details and a way into the admin panel.

```text
+--------------------------------------------------------------------------------+
|  Store                          Products              Cart (0)      Account    |
+--------------------------------------------------------------------------------+
|                                                                                |
|  Account                                                                       |
|                                                                                |
|  Email     admin@example.com                                                   |
|  Role      Admin                                                               |
|                                                                                |
|  [ Admin panel ]   [ Log out ]                                                 |
|                                                                                |
+--------------------------------------------------------------------------------+
```

## What's expected

- Load the signed-in user from the local API.
- Show email and role.
- **Admin panel** appears only for an admin. It opens `/admin`.
- **Log out** clears the session and the UI cart, then opens `/products`. The saved cart stays on the server for the next login.
- A signed-out visitor who opens `/account` goes to `/login`.

# CORS for writes

`WebConfig` currently allows only `GET`. Checkout has to `POST` an order.

## Tasks

- [ ] Open `WebConfig`.
- [ ] Keep the same origins: `http://localhost:*` and `https://*.netlify.app`.
- [ ] Allow `GET`, `POST`, `PUT`, and `DELETE` for `/api/**`.

Admin writes need `PUT` and `DELETE` too, so add them now.

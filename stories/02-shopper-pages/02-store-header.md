# Shared store header

The wireframes show the same header on shopper pages: Store, Products, and Cart with a count. That header is a shared component, not a page. More than one page uses it, so it belongs in `ui/src/app/components/`.

A page component is the landing screen for a route. The header is not a route. The page imports the header and places it at the top of the template.

## Tasks

- [ ] Create a shared header component in `ui/src/app/components/`.
- [ ] Link **Products** to `/products` with `routerLink`.
- [ ] Link **Cart** to `/cart` with `routerLink`.
- [ ] Show the cart item count. It can stay 0 until the cart story.
- [ ] Import the header into each shopper page component and use it in the template.

Keep `/` as the starter page in `app.html`. Do not replace that page with the store header.

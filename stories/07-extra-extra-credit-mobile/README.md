# Story: Extra extra credit mobile layout

This story is optional. The required stories can ship as a desktop UI. Extra extra credit makes the same pages usable on a phone.

Use one Angular UI. Do not build a separate mobile app. `index.html` already has the viewport tag. The work is layout.

Match `wireframes/mobile.md`. Check each page at about 375px wide and at a desktop width.

This story is mostly CSS. Change each component's CSS file so the same HTML and TypeScript still work on a phone. A media query such as `@media (max-width: 375px)` can stack a layout. The routes and the API stay the same.

## Tasks

1. [Shared header](01-header.md)
2. [Catalog and product detail](02-catalog-and-detail.md)
3. [Cart, checkout, and confirmation](03-cart-and-checkout.md)
4. [Admin pages](04-admin-pages.md)
5. [Login, account, and admin panel](05-auth-pages.md)
6. [Check phone and desktop](06-check-phone-and-desktop.md)
7. [Mobile layout tests](07-tests.md)

## Done when

- Every store page can be used at about 375px wide.
- The catalog, cart, and admin list do not require sideways scrolling.
- Buttons and links are large enough to tap.
- The same pages still work on a desktop.
- No separate mobile app was added.

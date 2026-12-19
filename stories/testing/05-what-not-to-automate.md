# What not to automate

The top of the triangle stays small. Do not write a browser script for every story.

## Tasks

- [ ] Use Bruno for a manual API check when a story names a URL and a status code.
- [ ] Use the browser once for the shopper path and once for the admin path.
- [ ] If you do the mobile story, check a phone width and a desktop width by hand.
- [ ] Do not add Cypress, Playwright, or another end-to-end runner unless you are asked to.

When a rule can be checked with a unit test, add the unit test. Use the browser to see that the page still fits together.

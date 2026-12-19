# Seed data

The catalog starts with the 10 products in `products.json`. Seed only when the table is empty, or a restart will insert the same products again.

## Tasks

- [ ] Create a startup class, such as a `CommandLineRunner`, that runs after the app starts.
- [ ] If `ProductRepository.count()` is 0, insert the 10 products from `products.json`.
- [ ] Copy name, description, price, stock, and image URL from that file.
- [ ] Restart the backend and confirm the table still has 10 products, not 20.

The seeder can use the repository, or a service method that saves products. Keep the 10 rows matching `products.json`.

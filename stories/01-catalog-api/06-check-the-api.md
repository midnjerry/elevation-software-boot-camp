# Check the catalog API

Keep the backend running. Use the browser or a REST client.

## Tasks

- [ ] Open `http://localhost:8080/api/products`. You should see 10 products.
- [ ] Open `http://localhost:8080/api/products/1`. You should see Canvas Tote.
- [ ] Open `http://localhost:8080/api/products/999`. You should get 404.
- [ ] Open `http://localhost:8080/h2-console` and confirm the `PRODUCT` rows are there. JDBC URL: `jdbc:h2:mem:bootcamp`. User: `sa`. Password: blank.

`GET /api/test` should still return `hello world`.

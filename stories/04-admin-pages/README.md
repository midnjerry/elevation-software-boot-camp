# Story: Admin pages

Build catalog management. Match `wireframes/admin-products.md`, `wireframes/admin-product-new.md`, and `wireframes/admin-product-edit.md`.

Reuse `Product`, `ProductRepository`, `ProductService`, and `ProductController` from the catalog API story. Add write methods to the service and controller. Do not create a second product stack for admin.

Admin screens are page components. They reuse the product API service. Save, cancel, edit, and delete use the router to move between `/admin/products`, `/admin/products/new`, and `/admin/products/:id`.

## Tasks

1. [Product repository writes](01-repository.md)
2. [Product service writes](02-service.md)
3. [Product controller writes](03-controller.md)
4. [Check the write API](04-check-the-write-api.md)
5. [Product API service writes](05-product-api-service.md)
6. [Admin product list](06-admin-product-list.md)
7. [Add product page](07-add-product-page.md)
8. [Edit product page](08-edit-product-page.md)

## Done when

- Admin writes go controller -> service -> repository.
- The admin can list, search, add, edit, and delete products.
- The shopper catalog shows those same changes.
- Invalid forms do not save.

# `/admin/products/new`

Add starts with an empty form.

```text
+--------------------------------------------------------------------------------+
|  Store Admin                                                    Products       |
+--------------------------------------------------------------------------------+
|                                                                                |
|  Add product                                                                   |
|                                                                                |
|  Name                                                                          |
|  [________________________________]                                            |
|                                                                                |
|  Description                                                                   |
|  [________________________________]                                            |
|  [________________________________]                                            |
|                                                                                |
|  Price                         Stock                                           |
|  [__________]                  [__________]                                    |
|                                                                                |
|  Image                                                                         |
|  [________________________________]                                            |
|  [ image preview ]                                                             |
|                                                                                |
|  [ Save ]   [ Cancel ]                                                         |
|                                                                                |
+--------------------------------------------------------------------------------+
```

## What's expected

- The form starts empty.
- **Save** creates the product and returns to `/admin/products`.
- **Cancel** returns to `/admin/products` and creates nothing.
- If an image path or URL is entered, show a preview under the field.

## Validation

Save stays blocked until the required fields are valid. Show the problem next to the field.

```text
|  Name                                                                          |
|  [________________________________]                                            |
|  Name is required.                                                             |
|                                                                                |
|  Price                         Stock                                           |
|  [ -1______]                   [ 2.5_____]                                     |
|  Price must be zero or more.   Stock must be a whole number.                   |
```

| Field | Rule |
| --- | --- |
| Name | Required. |
| Price | Required. Zero or more. |
| Stock | Required. Whole number, zero or more. |
| Description | Optional. |
| Image | Optional. |

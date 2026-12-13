# Product Management API

A RESTful API for managing products in an inventory system. Built with Node.js, Express, and express-validator.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Server runs on `http://localhost:3000` by default (configurable via `PORT` environment variable).

## API Documentation

- **OpenAPI Specification**: [docs/openapi.yaml](docs/openapi.yaml)
- **Interactive Docs**: Import the OpenAPI spec into [Swagger UI](https://swagger.io/tools/swagger-ui/) or [Redoc](https://redocly.com/)

## Base URL

```
http://localhost:3000/api/products
```

## Endpoints

| Method   | Endpoint            | Description                   | Success | Error Codes   |
| -------- | ------------------- | ----------------------------- | ------- | ------------- |
| `GET`    | `/api/products`     | List all products             | 200     | 500           |
| `GET`    | `/api/products/:id` | Get product by ID             | 200     | 404, 500      |
| `POST`   | `/api/products`     | Create new product            | 201     | 400, 500      |
| `PUT`    | `/api/products/:id` | Update product (full replace) | 200     | 400, 404, 500 |
| `DELETE` | `/api/products/:id` | Delete product                | 200     | 404, 500      |

## Product Schema

### Response Object (`Product`)

| Field         | Type    | Required | Description                            |
| ------------- | ------- | -------- | -------------------------------------- |
| `id`          | string  | Yes      | Auto-generated timestamp ID            |
| `name`        | string  | Yes      | Product name                           |
| `sku`         | string  | Yes      | Stock Keeping Unit (unique)            |
| `description` | string  | No       | Product description (optional)         |
| `category`    | string  | Yes      | Product category                       |
| `price`       | number  | Yes      | Price (positive float)                 |
| `stock`       | integer | Yes      | Stock quantity (non-negative)          |
| `status`      | string  | Yes      | Enum: `active`, `inactive`, `archived` |
| `createdAt`   | string  | Yes      | ISO 8601 creation timestamp            |

### Request Object (`ProductInput` for POST/PUT)

| Field         | Type    | Required | Validation                           |
| ------------- | ------- | -------- | ------------------------------------ |
| `name`        | string  | Yes      | Non-empty                            |
| `sku`         | string  | Yes      | Non-empty                            |
| `description` | string  | No       | Optional                             |
| `category`    | string  | Yes      | Non-empty                            |
| `price`       | number  | Yes      | > 0                                  |
| `stock`       | integer | Yes      | >= 0                                 |
| `status`      | string  | Yes      | `active` \| `inactive` \| `archived` |

## Response Format

All responses follow a consistent envelope:

```json
{
  "success": true,
  "data": {},
  "error": null
}
```

### Success Examples

**Single Product (200/201):**

```json
{
  "success": true,
  "data": {
    "id": "1702456789012",
    "name": "Wireless Headphones",
    "sku": "WH-1000XM5",
    "description": "Premium noise-cancelling headphones",
    "category": "electronics",
    "price": 349.99,
    "stock": 50,
    "status": "active",
    "createdAt": "2024-12-13T10:30:00.000Z"
  },
  "error": null
}
```

**Product List (200):**

```json
{
  "success": true,
  "data": [
    { "id": "...", "name": "...", ... },
    { "id": "...", "name": "...", ... }
  ],
  "error": null
}
```

**Delete (200):**

```json
{
  "success": true,
  "data": { "message": "Product deleted successfully" },
  "error": null
}
```

### Error Examples

**Validation Error (400):**

```json
{
  "success": false,
  "data": null,
  "error": [
    {
      "type": "field",
      "value": "",
      "msg": "Name is required",
      "path": "name",
      "location": "body"
    },
    {
      "type": "field",
      "value": -10,
      "msg": "Price must be a positive number",
      "path": "price",
      "location": "body"
    }
  ]
}
```

**Not Found (404):**

```json
{
  "success": false,
  "data": null,
  "error": "Product not found"
}
```

**Server Error (500):**

```json
{
  "success": false,
  "data": null,
  "error": "Internal Server Error"
}
```

## cURL Examples

### List All Products

```bash
curl -X GET "http://localhost:3000/api/products" \
  -H "Accept: application/json"
```

### Get Product by ID

```bash
curl -X GET "http://localhost:3000/api/products/1702456789012" \
  -H "Accept: application/json"
```

### Create Product

```bash
curl -X POST "http://localhost:3000/api/products" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "name": "Wireless Headphones",
    "sku": "WH-1000XM5",
    "description": "Premium noise-cancelling headphones",
    "category": "electronics",
    "price": 349.99,
    "stock": 50,
    "status": "active"
  }'
```

### Update Product

```bash
curl -X PUT "http://localhost:3000/api/products/1702456789012" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "name": "Wireless Headphones Pro",
    "sku": "WH-1000XM5",
    "description": "Updated description",
    "category": "electronics",
    "price": 399.99,
    "stock": 45,
    "status": "active"
  }'
```

### Delete Product

```bash
curl -X DELETE "http://localhost:3000/api/products/1702456789012" \
  -H "Accept: application/json"
```

## JavaScript (Fetch) Examples

```javascript
const BASE_URL = "http://localhost:3000/api/products";

// List all products
const products = await fetch(BASE_URL).then((r) => r.json());

// Get single product
const product = await fetch(`${BASE_URL}/1702456789012`).then((r) => r.json());

// Create product
const created = await fetch(BASE_URL, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: "Wireless Headphones",
    sku: "WH-1000XM5",
    category: "electronics",
    price: 349.99,
    stock: 50,
    status: "active",
  }),
}).then((r) => r.json());

// Update product
const updated = await fetch(`${BASE_URL}/1702456789012`, {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: "Wireless Headphones Pro",
    sku: "WH-1000XM5",
    category: "electronics",
    price: 399.99,
    stock: 45,
    status: "active",
  }),
}).then((r) => r.json());

// Delete product
const deleted = await fetch(`${BASE_URL}/1702456789012`, {
  method: "DELETE",
}).then((r) => r.json());
```

## Project Structure

```
src/
├── index.js                 # App entry point
├── controllers/
│   └── productController.js # Request handlers
├── middleware/
│   ├── errorHandler.js      # Global error handling
│   └── validate.js          # Validation middleware
├── repositories/
│   └── productRepository.js # In-memory data store
├── routes/
│   └── productRoutes.js     # Route definitions
└── utils/
    └── response.js          # Standardized response helper
```

## Validation Details

The API uses `express-validator` for request validation. All fields are validated on `POST` and `PUT`:

- **name**: Required, string, not empty
- **sku**: Required, string, not empty
- **description**: Optional, string
- **category**: Required, string, not empty
- **price**: Required, float, greater than 0
- **stock**: Required, integer, >= 0
- **status**: Required, enum ['active', 'inactive', 'archived']

Validation errors return **400** with detailed error array in the `error` field.

## Error Handling

- **400**: Invalid request body (validation failed)
- **404**: Product not found (GET by ID, PUT, DELETE)
- **500**: Unexpected server errors (logged to console)

All errors use the standard response envelope with `success: false`.

## License

ISC

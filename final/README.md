# Final - Nike Store (Express, MongoDB, EJS)

- Name: Asad Imtiaz
- Roll number: FA24-BCS-062
- N = 62
- P = (62 mod 5) + 8 = 10 products seeded
- S = (62 mod 4) + 4 = 6 products per page
- L = (62 mod 6) + 2 = 4 (stock 1 to 3 shows "Low stock")

## How to run

1. Start MongoDB.
2. In `final/`, copy `.env.example` to `.env` and set:
   - `PORT` - server port (3000 if not set)
   - `MONGO_URI` - MongoDB connection string
   - `JWT_SECRET` - secret for customer login tokens
   - `ADMIN_PASSWORD` - password for the admin panel
   - `SESSION_SECRET` - secret for the session cookie
3. Run:

```
npm install
npm run seed
npm start
```

4. Open http://localhost:3000 (admin panel: http://localhost:3000/admin/login)

## Routes

| Route | What it does |
|---|---|
| GET / | Home page with search, category filter, sort and pagination |
| GET /products/:id | Product page |
| GET /admin/login | Admin login form |
| POST /admin/login | Checks the admin password and starts the session |
| POST /admin/logout | Destroys the session |
| GET /admin/products | Table of all products |
| GET /admin/products/new | New product form |
| POST /admin/products | Creates a product |
| GET /admin/products/:id/edit | Edit product form |
| POST /admin/products/:id | Updates a product |
| POST /admin/products/:id/delete | Deletes a product |
| GET /api/products | All products as JSON |
| GET /api/products/:id | One product as JSON |
| POST /api/auth/register | Registers a customer |
| POST /api/auth/login | Logs a customer in and returns a token |
| GET /api/auth/me | Logged-in customer's details |
| POST /api/orders | Places an order (token required) |

Any other URL shows the 404 page.

## Files changed

Added:

- `.env.example`
- `FA24-BCS-062-final.pdf`
- `README.md`
- `app.js`
- `config/examConstants.js`
- `controllers/adminController.js`
- `controllers/viewController.js`
- `middleware/adminMiddleware.js`
- `routes/adminRoutes.js`
- `routes/viewRoutes.js`
- `seed.js`
- `views/404.ejs`
- `views/500.ejs`
- `views/admin/login.ejs`
- `views/admin/product-form.ejs`
- `views/admin/products.ejs`
- `views/index.ejs`
- `views/partials/footer.ejs`
- `views/partials/header.ejs`
- `views/product.ejs`

Modified:

- `config/database.js`
- `data/products.json`
- `models/Product.js`
- `package-lock.json`
- `package.json`
- `public/cart.js`
- `public/catalogue.js`
- `public/mainpage.css`
- `public/product.js`
- `public/productstyles.css`
- `seedProducts.js`
- `server.js`

## AI tools used

- Claude
- [ADD ANY OTHERS YOU USED, OR DELETE THIS LINE]

# ecommweb

A learning-oriented e-commerce storefront built with Node.js, Express and EJS. The project demonstrates storefront navigation, a searchable catalogue, a browser-local shopping cart and a contact form. It is a prototype, not a production shopping or payment platform.

## Features and limitations

- Storefront and shop pages rendered server-side with EJS.
- Search, category and price sorting with eight fictional sample products.
- Browser-local cart with quantities, removal, and totals; no accounts or payments.
- JSON product API for developers experimenting with alternate frontends.
- Demonstration contact form with server-side validation.
- Optional MongoDB persistence for contact messages.
- Mock sign-in and checkout pages. No authentication, real orders, inventory management or payment processing is implemented.
- Some visual assets and libraries are loaded from third-party CDNs; an internet connection may be needed for the full appearance.

## Getting started

Prerequisites: Git and Node.js 22 or newer with npm.

```sh
git clone https://github.com/ady1518/ecommweb.git
cd ecommweb
npm ci
npm start
```

Open http://localhost:3000. The app runs without a database by default. The demo contact form validates input but does not store it.

To run on another port:

```sh
PORT=8080 npm start
```

For optional local contact-message storage, start MongoDB locally and set the environment variable before starting the app:

```sh
MONGODB_URI=mongodb://127.0.0.1:27017/ecommweb npm start
```

Use fictional data in the demo. Never supply actual credentials, card data or sensitive customer information.

## Product API and cart

Open [the catalogue](http://localhost:3000/shop) to browse products and add them to the local cart. The cart persists in browser storage, does not create orders, and does not store personal data.

`GET /api/products` returns an object with `currency` (INR) and a `products` array containing `id`, `name`, `category`, `price` (whole rupees), and `description`. Supported optional query parameters:

| Parameter | Example |
| --- | --- |
| `q` | `tote` |
| `category` | `home` |
| `sort` | `price-asc`, `price-desc`, or `name` |

```sh
curl 'http://localhost:3000/api/products?category=home&sort=price-asc'
```

To extend the sample catalogue, edit `lib/catalog.js`. To reuse the cart logic, see `public/javascripts/cart-core.js` and its unit tests.

## Development and testing

```sh
npm run dev
npm test
```

Tests cover catalogue filtering, cart calculation and normalization, contact validation, basic demo page availability and rejection of unexpected sensitive form fields. See [CONTRIBUTING.md](CONTRIBUTING.md) for how to submit improvements.

## Project layout

- `app.js` — Express configuration
- `bin/www` — server entry point and optional database connection
- `routes/` — page and contact routes
- `lib/contact.js` — input validation
- `views/` — EJS templates
- `public/` — frontend assets
- `test/` — automated tests

## Known limitations and next steps

- Audit and update legacy dependencies and external assets before any public deployment.
- Improve accessibility, mobile usability and portability of all storefront links.
- Add inventory and server-side order management only if evolving beyond the demo.
- Review third-party asset permissions before redistribution.

## License

Original source code and documentation are licensed under [MIT](LICENSE). Third-party dependencies and assets are excluded from this grant; see [third-party notices](THIRD_PARTY_NOTICES.md).

Please use GitHub Issues for reproducible bugs or suggestions. Do not include personal information or secrets in reports.

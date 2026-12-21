# ecommweb

A learning-oriented e-commerce storefront built with Node.js, Express and EJS. The project demonstrates storefront navigation, product pages and a contact form. It is a prototype, not a production shopping or payment platform.

## Features and limitations

- Storefront and shop pages rendered server-side with EJS.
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

## Development and testing

```sh
npm run dev
npm test
```

Tests cover contact validation, basic demo page availability and rejection of unexpected sensitive form fields. See [CONTRIBUTING.md](CONTRIBUTING.md) for how to submit improvements.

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
- Add catalogue data and a mock cart before considering real commerce integration.
- Review licensing and third-party asset permissions before redistribution. A source-available repository is not automatically licensed for reuse.

Please use GitHub Issues for reproducible bugs or suggestions. Do not include personal information or secrets in reports.

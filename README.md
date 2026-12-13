# e-plantShopping

**Paradise Nursery** is a React + Redux Toolkit shopping cart application for an online house plant shop. This repository is named `e-plantShopping`.

## Features
- Landing page with company name, description and a **Get Started** button
- Navbar (Home, Plants, Cart icon with live item count) on the product and cart pages
- Product listing with 3 categories x 6 plants (image, name, description, price)
- **Add to Cart** button that disables and reads "Added to Cart" once the plant is in the cart
- Cart page: per-plant subtotal, overall total, +/- quantity buttons, Delete, Continue Shopping and Checkout ("Coming Soon")

## Tech stack
React, Redux Toolkit, React-Redux, Vite, gh-pages

## Run locally
```bash
npm install
npm run dev
```

## Deploy
```bash
npm run deploy
```
(`vite.config.js` must contain `base: "/e-plantShopping"`.)
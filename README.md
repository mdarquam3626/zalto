# Zalto — E-Commerce Web Application

**Zalto** is a frontend e-commerce web application built with **React** and **Vite**. It lets users browse product categories, search products in real time, inspect product details, manage a persistent shopping cart, place orders, and view order history. Product data is loaded live from the [DummyJSON Products API](https://dummyjson.com/docs/products), while cart and order data are persisted client-side using `localStorage`.

## Live Demo

- **Live Link:** _Not deployed yet — replace this with your live URL (e.g. `https://your-zalto-app.vercel.app`) once deployed._

---

## Functionalities

- **Home & Category Discovery (`/`)**
  - Hero banner with call-to-action navigating to the full product catalog.
  - Fetches product categories dynamically and pairs each with local category imagery (`public/categories/`).
  - Real-time category filtering via the header search bar.
- **All Products (`/product`)**
  - Lists products fetched from DummyJSON with image, title, short description, star rating graphic, and INR-converted price (`₹`, calculated as `Math.round(94 * price)`).
  - Real-time search by product title.
  - **Add to Cart** with duplicate-item detection and user alert feedback.
- **Category Listing (`/categories/:slug`)**
  - Displays products filtered by the selected category slug.
  - Supports real-time title search and **Add to Cart**.
- **Product Details (`/product/:id`)**
  - Shows full product image, title, hashtag labels, brand, full description, and INR-converted price.
  - Supports **Add to Cart** with duplicate detection. *(The **Buy Now** button on this page is currently a UI placeholder with no checkout handler wired up yet.)*
- **Shopping Cart (`/cart`)**
  - Persists items under the `cart` key in `localStorage`.
  - Real-time search across cart items, item removal, and live total item count / total price calculation.
  - Supports single-item checkout (**Buy Now** on a card) and bulk checkout (**Buy Now** in the cart summary bar).
- **Order Placed Confirmation (`/order-placed`)**
  - Displays order success confirmation with a button to return to the home page.
- **Order History (`/order-history`)**
  - Reads placed orders from the `orders` key in `localStorage`.
  - Shows total orders count, order date and timestamp, product card details, search filtering, and click-through to product details.
- **Contact Us (`/contact`)**
  - Displays support contact fields *(currently populated with placeholder values)*.
- **404 Not Found (`*`)**
  - Catch-all fallback page with an illustration and a **Back to Home** button.
- **Shared Header Navigation**
  - Brand logo linking to `/`, search input bar, and navigation links to **Products**, **Cart**, **Orders**, and **Contact Us**.
- **Loading States**
  - Uses `BarLoader` from `react-spinners` while fetching categories, product lists, and product details.

---

## Languages, Frameworks & Tools

| Category | Technology | Version |
| :--- | :--- | :--- |
| **Languages** | JavaScript (ES Modules, JSX), HTML5, CSS3 | — |
| **UI Library** | React / React DOM | `^19.2.6` |
| **Routing** | React Router (`react-router`) | `^7.17.0` |
| **Loading Indicator** | React Spinners (`BarLoader`) | `^0.17.0` |
| **Build Tool** | Vite | `^8.0.12` |
| **Vite Plugin** | `@vitejs/plugin-react` | `^6.0.1` |
| **Linting** | ESLint (`@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`) | `^10.3.0` |
| **Data Source** | DummyJSON REST API (`fetch`) | — |
| **Persistence** | Browser `localStorage` (`cart`, `orders`) | — |

---

## Application Routes

| Path | Component | Description |
| :--- | :--- | :--- |
| `/` | `Home` | Hero section and searchable category grid |
| `/categories/:slug` | `Categories` | Products for a specific category |
| `/product` | `Products` | Full searchable product catalog |
| `/product/:id` | `ProductDetails` | Detailed view for a single product |
| `/cart` | `Cart` | Shopping cart, totals, and checkout |
| `/order-placed` | `OrderPlaced` | Post-checkout confirmation screen |
| `/order-history` | `OrderHistory` | Previously placed orders with timestamps |
| `/contact` | `Contact` | Contact and customer care information |
| `*` | `NotFound` | 404 fallback page |

## API Endpoints Used

| Endpoint | Used In | Purpose |
| :--- | :--- | :--- |
| `GET https://dummyjson.com/products/categories` | `Home` | Fetch all product categories |
| `GET https://dummyjson.com/products` | `Products` | Fetch the product catalog |
| `GET https://dummyjson.com/products/category/:slug` | `Categories` | Fetch products in a category |
| `GET https://dummyjson.com/products/:id` | `ProductDetails` | Fetch details for a single product |

---

## Project Structure

```text
ecommerce/
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── public/
│   ├── favicon.svg
│   ├── categories/         # Category card images mapped by API slug
│   ├── home/               # Hero and home assets
│   ├── Stars/              # Star rating images (0star.png – 5star.png)
│   ├── NotFoundImages.jpeg
│   ├── order-placed.png
│   └── verify-img.png
└── src/
    ├── main.jsx            # Entry point mounting <App />
    ├── App.jsx             # React Router route configuration
    ├── App.css
    ├── index.css
    └── components/
        ├── Headers/        # Shared Header (logo, search bar, nav links)
        ├── Home/           # Landing hero & category grid
        ├── Categories/     # Category-filtered product listing
        ├── Products/       # Full product listing
        ├── ProductDetails/ # Single product view
        ├── Cart/           # Cart management & checkout
        ├── OrderPlaced/    # Order confirmation screen
        ├── OrderHistory/   # Stored orders list
        ├── Contact/        # Contact details page
        └── NotFound/       # 404 page
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended for Vite 8)
- npm

### Installation & Local Development

```bash
cd ecommerce
npm install
npm run dev
```

Vite will start a local development server (usually at `http://localhost:5173`).

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## Notes & Current Limitations

- **Client-side persistence only:** Cart items and order history are saved in the browser's `localStorage` and are not synced to a backend database.
- **Placeholder content & actions:** Contact details on `/contact` contain placeholder values, and the **Buy Now** button on `/product/:id` is not yet wired to checkout.
- **Currency conversion:** Product prices returned in USD by DummyJSON are converted to INR using a fixed multiplier (`94`).
- **Search bar behavior:** The header search bar filters items on `Home`, `Products`, `Categories`, `Cart`, and `OrderHistory`.

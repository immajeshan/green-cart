# GreenCart

Fresh vegetables, delivered. GreenCart is a small storefront built with vanilla JavaScript (ES modules) and modular CSS. Vite bundles it.

## Getting started

```bash
npm install
npm run dev       # start the dev server at http://localhost:5173
npm run build     # make a production build in dist/
npm run preview   # serve the production build
```

## Scripts

| Script                 | Purpose                   |
| ---------------------- | ------------------------- |
| `npm test`             | Run unit tests (Vitest)   |
| `npm run lint`         | Lint with ESLint          |
| `npm run format`       | Format with Prettier      |
| `npm run format:check` | Check formatting (for CI) |

## Project structure

```
green-cart/
├── index.html              # HTML shell (markup only)
├── public/                 # Static assets copied as-is (favicon, …)
├── src/
│   ├── main.js             # Entry point: connects the store and components
│   ├── config/
│   │   └── constants.js    # Business rules: currency, delivery fee, thresholds
│   ├── data/
│   │   └── products.js     # Product catalogue and categories
│   ├── store/
│   │   ├── cart.js         # Cart state, pricing and subscriptions (pure logic)
│   │   └── catalog.js      # Product filtering (category + search)
│   ├── components/         # UI modules: render functions and event bindings
│   │   ├── Header.js
│   │   ├── CategoryList.js
│   │   ├── ProductGrid.js
│   │   ├── QuantityControl.js
│   │   ├── CartPanel.js
│   │   ├── CheckoutDialog.js
│   │   └── Toast.js
│   ├── utils/
│   │   ├── dom.js          # DOM helpers
│   │   └── format.js       # Money and pluralisation formatting
│   └── styles/
│       ├── index.css       # Imports every stylesheet in order
│       ├── base/           # Design tokens and reset
│       ├── layout/         # Header and page layout
│       └── components/     # One stylesheet per component, with its media queries
└── tests/
    └── unit/               # Vitest unit tests for the store logic
```

### Conventions

- **Business logic stays separate from the DOM.** `store/` and `utils/format.js` never touch the DOM, so you can unit-test them.
- **Components** render from state and report user actions through callbacks. `main.js` is the only place that connects them.
- **Each component has its own styles.** A component's CSS, including its responsive rules, lives in `styles/components/<name>.css`.
- **No magic numbers.** Prices, fees and thresholds live in `config/constants.js`.

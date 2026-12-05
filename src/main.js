import "./styles/index.css";

import { ALL_CATEGORIES } from "./config/constants.js";
import { CATEGORIES, FRUITS, PRODUCTS, VEGETABLES } from "./data/products.js";
import { createCartStore } from "./store/cart.js";
import { filterProducts } from "./store/catalog.js";
import { initHeader, renderHeaderCount } from "./components/Header.js";
import { initCategoryList, renderCategoryList } from "./components/CategoryList.js";
import { renderProductGrid } from "./components/ProductGrid.js";
import { initCartPanel, renderCartPanel, scrollToCart } from "./components/CartPanel.js";
import { initCheckoutDialog } from "./components/CheckoutDialog.js";
import { createToast } from "./components/Toast.js";

const cart = createCartStore(PRODUCTS);
const toast = createToast();
const filters = { category: ALL_CATEGORIES, query: "" };

function renderProducts() {
  renderProductGrid("#products", filterProducts(VEGETABLES, filters), cart.getQuantity, "vegetables");
  // Category chips are vegetable categories, so fruits only follow the search query.
  renderProductGrid("#fruits", filterProducts(FRUITS, { query: filters.query }), cart.getQuantity, "fruits");
}

function renderCart() {
  const summary = cart.getSummary();
  renderHeaderCount(summary.itemCount);
  renderCartPanel(summary);
}

initHeader({
  onSearch(query) {
    filters.query = query;
    renderProducts();
  },
  onCartJump: scrollToCart,
});

initCategoryList({
  onSelect(category) {
    filters.category = category;
    renderCategoryList(CATEGORIES, filters.category);
    renderProducts();
  },
});

const checkoutDialog = initCheckoutDialog({
  onSubmit(customer) {
    cart.clear();
    toast.show(`Thanks, ${customer.name}! Your demo order has been placed.`);
  },
});

initCartPanel({
  onCheckout() {
    const { itemCount, total } = cart.getSummary();
    if (itemCount) checkoutDialog.open(total);
  },
});

// Quantity +/- and ADD buttons live in both the grid and the cart panel.
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  if (button.dataset.action === "increase") cart.increase(button.dataset.id);
  else cart.decrease(button.dataset.id);
});

cart.subscribe(() => {
  renderProducts();
  renderCart();
});

renderCategoryList(CATEGORIES, filters.category);
renderProducts();
renderCart();

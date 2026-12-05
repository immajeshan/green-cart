import { ALL_CATEGORIES } from "../config/constants.js";

export function filterProducts(products, { category = ALL_CATEGORIES, query = "" } = {}) {
  const normalizedQuery = query.trim().toLowerCase();
  return products.filter((product) => {
    const matchesCategory = category === ALL_CATEGORIES || product.category === category;
    const matchesSearch = `${product.name} ${product.category}`.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });
}

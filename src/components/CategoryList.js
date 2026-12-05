import { $ } from "../utils/dom.js";

export function renderCategoryList(categories, activeCategory) {
  $("#categories").innerHTML = categories
    .map(
      (category) => `
        <button class="category ${activeCategory === category ? "active" : ""}" type="button" data-category="${category}">
          ${category}
        </button>
      `,
    )
    .join("");
}

export function initCategoryList({ onSelect }) {
  $("#categories").addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (button) onSelect(button.dataset.category);
  });
}

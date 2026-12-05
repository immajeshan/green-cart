import { $ } from "../utils/dom.js";
import { formatMoney } from "../utils/format.js";
import { quantityButtons } from "./QuantityControl.js";

const productCard = (product, quantity) => `
  <article class="product">
    <div class="product-image" aria-hidden="true">${product.emoji}</div>
    <div class="product-info">
      <h3>${product.name}</h3>
      <div class="weight">${product.detail}</div>
      <div class="product-bottom">
        <span class="price">${formatMoney(product.price)}</span>
        ${
          quantity
            ? `<div class="quantity-control" aria-label="${product.name} quantity">${quantityButtons(product, quantity)}</div>`
            : `<button class="add-button" type="button" data-action="increase" data-id="${product.id}">ADD</button>`
        }
      </div>
    </div>
  </article>
`;

export function renderProductGrid(selector, products, getQuantity, emptyLabel = "products") {
  $(selector).innerHTML = products.length
    ? products.map((product) => productCard(product, getQuantity(product.id))).join("")
    : `<div class="no-results">No ${emptyLabel} found. Try a different search.</div>`;
}

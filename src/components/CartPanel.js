import { FREE_DELIVERY_THRESHOLD } from "../config/constants.js";
import { $ } from "../utils/dom.js";
import { formatMoney, pluralize } from "../utils/format.js";
import { quantityButtons } from "./QuantityControl.js";

const cartItem = (item) => `
  <div class="cart-item">
    <span class="cart-emoji" aria-hidden="true">${item.emoji}</span>
    <div>
      <div class="cart-item-name">${item.name}</div>
      <div class="cart-item-price">${formatMoney(item.price)} · ${item.detail}</div>
    </div>
    <div class="cart-qty">${quantityButtons(item, item.quantity)}</div>
  </div>
`;

const emptyCart = `<div class="empty-cart"><div>🧺</div><p>Your basket is waiting for something fresh.</p></div>`;

function deliveryHint({ itemCount, subtotal }) {
  if (itemCount === 0) return "Add items to start your order";
  if (subtotal >= FREE_DELIVERY_THRESHOLD) return "You unlocked free delivery!";
  return `Add ${formatMoney(FREE_DELIVERY_THRESHOLD - subtotal)} more for free delivery`;
}

export function renderCartPanel(summary) {
  const { items, itemCount, subtotal, deliveryFee, total } = summary;
  $("#itemCount").textContent = pluralize(itemCount, "item");
  $("#subtotal").textContent = formatMoney(subtotal);
  $("#delivery").textContent = deliveryFee === 0 && itemCount > 0 ? "FREE" : formatMoney(deliveryFee);
  $("#total").textContent = formatMoney(total);
  $("#deliveryHint").textContent = deliveryHint(summary);
  $("#checkout").disabled = itemCount === 0;
  $("#cartItems").innerHTML = items.length ? items.map(cartItem).join("") : emptyCart;
}

export function initCartPanel({ onCheckout }) {
  $("#checkout").addEventListener("click", onCheckout);
}

export function scrollToCart() {
  $("#cart").scrollIntoView({ behavior: "smooth", block: "center" });
}

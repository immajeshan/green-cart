import { $ } from "../utils/dom.js";

export function initHeader({ onSearch, onCartJump }) {
  $("#search").addEventListener("input", (event) => onSearch(event.target.value));
  $("#cartJump").addEventListener("click", onCartJump);
}

export function renderHeaderCount(count) {
  $("#headerCount").textContent = `(${count})`;
}

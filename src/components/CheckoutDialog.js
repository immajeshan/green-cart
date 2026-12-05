import { $ } from "../utils/dom.js";
import { formatMoney } from "../utils/format.js";

export function initCheckoutDialog({ onSubmit }) {
  const dialog = $("#checkoutDialog");
  const form = $("#checkoutForm");

  $("#closeDialog").addEventListener("click", () => dialog.close());

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const customer = {
      name: formData.get("name").trim(),
      phone: formData.get("phone").trim(),
      address: formData.get("address").trim(),
    };
    form.reset();
    dialog.close();
    onSubmit(customer);
  });

  return {
    open(total) {
      $("#orderTotal").textContent = formatMoney(total);
      dialog.showModal();
    },
  };
}

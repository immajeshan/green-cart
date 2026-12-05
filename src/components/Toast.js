import { TOAST_DURATION_MS } from "../config/constants.js";
import { $ } from "../utils/dom.js";

export function createToast(selector = "#toast") {
  const toast = $(selector);
  let timer;

  return {
    show(message) {
      toast.textContent = message;
      toast.classList.add("show");
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove("show"), TOAST_DURATION_MS);
    },
  };
}

import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from "../config/constants.js";

export function calculateDeliveryFee(itemCount, subtotal) {
  return itemCount === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
}

/**
 * Cart state: quantity per product id, with change subscriptions.
 */
export function createCartStore(products) {
  const quantities = new Map();
  const listeners = new Set();
  const notify = () => listeners.forEach((listener) => listener());

  const getQuantity = (id) => quantities.get(id) || 0;

  function setQuantity(id, quantity) {
    if (quantity > 0) quantities.set(id, quantity);
    else quantities.delete(id);
    notify();
  }

  return {
    getQuantity,
    increase: (id) => setQuantity(id, getQuantity(id) + 1),
    decrease: (id) => setQuantity(id, Math.max(0, getQuantity(id) - 1)),
    clear() {
      quantities.clear();
      notify();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSummary() {
      const items = products
        .filter((product) => getQuantity(product.id) > 0)
        .map((product) => ({ ...product, quantity: getQuantity(product.id) }));
      const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
      const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const deliveryFee = calculateDeliveryFee(itemCount, subtotal);
      return { items, itemCount, subtotal, deliveryFee, total: subtotal + deliveryFee };
    },
  };
}

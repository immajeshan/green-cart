import { describe, expect, it, vi } from "vitest";
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from "../../src/config/constants.js";
import { calculateDeliveryFee, createCartStore } from "../../src/store/cart.js";

const products = [
  { id: "a", name: "A", price: 100 },
  { id: "b", name: "B", price: 50 },
];

describe("calculateDeliveryFee", () => {
  it("is free for an empty cart", () => expect(calculateDeliveryFee(0, 0)).toBe(0));
  it("charges below the threshold", () => expect(calculateDeliveryFee(1, 100)).toBe(DELIVERY_FEE));
  it("is free at the threshold", () => expect(calculateDeliveryFee(3, FREE_DELIVERY_THRESHOLD)).toBe(0));
});

describe("createCartStore", () => {
  it("tracks quantities and never goes below zero", () => {
    const cart = createCartStore(products);
    cart.increase("a");
    cart.increase("a");
    cart.decrease("a");
    cart.decrease("b");
    expect(cart.getQuantity("a")).toBe(1);
    expect(cart.getQuantity("b")).toBe(0);
  });

  it("summarises items, subtotal, delivery and total", () => {
    const cart = createCartStore(products);
    cart.increase("a");
    cart.increase("b");
    expect(cart.getSummary()).toMatchObject({ itemCount: 2, subtotal: 150, deliveryFee: DELIVERY_FEE, total: 175 });

    cart.increase("a");
    cart.increase("a");
    expect(cart.getSummary()).toMatchObject({ subtotal: 350, deliveryFee: 0, total: 350 });
  });

  it("notifies subscribers and empties on clear", () => {
    const cart = createCartStore(products);
    const listener = vi.fn();
    cart.subscribe(listener);
    cart.increase("a");
    cart.clear();
    expect(listener).toHaveBeenCalledTimes(2);
    expect(cart.getSummary().items).toEqual([]);
  });
});

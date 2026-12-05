import { describe, expect, it } from "vitest";
import { PRODUCTS } from "../../src/data/products.js";
import { filterProducts } from "../../src/store/catalog.js";

describe("filterProducts", () => {
  it("returns everything by default", () => {
    expect(filterProducts(PRODUCTS)).toHaveLength(PRODUCTS.length);
  });

  it("filters by category", () => {
    const result = filterProducts(PRODUCTS, { category: "Leafy greens" });
    expect(result.map((p) => p.id)).toEqual(["broccoli", "spinach"]);
  });

  it("searches name and category, case-insensitively", () => {
    expect(filterProducts(PRODUCTS, { query: "  TOMATO " }).map((p) => p.id)).toEqual(["tomato"]);
    expect(filterProducts(PRODUCTS, { query: "root" })).toHaveLength(2);
  });
});

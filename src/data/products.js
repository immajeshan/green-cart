import { ALL_CATEGORIES } from "../config/constants.js";

export const PRODUCTS = [
  { id: "tomato", name: "Tomato", detail: "500 g", price: 32, emoji: "🍅", category: "Daily basics" },
  { id: "potato", name: "Potato", detail: "1 kg", price: 38, emoji: "🥔", category: "Daily basics" },
  { id: "onion", name: "Red Onion", detail: "1 kg", price: 42, emoji: "🧅", category: "Daily basics" },
  { id: "carrot", name: "Carrot", detail: "500 g", price: 36, emoji: "🥕", category: "Root vegetables" },
  { id: "broccoli", name: "Broccoli", detail: "1 pc", price: 55, emoji: "🥦", category: "Leafy greens" },
  { id: "capsicum", name: "Green Capsicum", detail: "500 g", price: 40, emoji: "🫑", category: "Daily basics" },
  { id: "corn", name: "Sweet Corn", detail: "2 pcs", price: 45, emoji: "🌽", category: "Seasonal" },
  { id: "cucumber", name: "Cucumber", detail: "500 g", price: 28, emoji: "🥒", category: "Daily basics" },
  { id: "spinach", name: "Fresh Spinach", detail: "1 bunch", price: 25, emoji: "🥬", category: "Leafy greens" },
  { id: "eggplant", name: "Brinjal", detail: "500 g", price: 34, emoji: "🍆", category: "Seasonal" },
  { id: "chili", name: "Green Chili", detail: "100 g", price: 12, emoji: "🌶️", category: "Daily basics" },
  { id: "garlic", name: "Garlic", detail: "200 g", price: 30, emoji: "🧄", category: "Root vegetables" },
];

export const CATEGORIES = [ALL_CATEGORIES, "Daily basics", "Leafy greens", "Root vegetables", "Seasonal"];

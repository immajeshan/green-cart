import { ALL_CATEGORIES } from "../config/constants.js";

export const VEGETABLES = [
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

export const FRUITS = [
  { id: "banana", name: "Banana", detail: "1 dozen", price: 60, emoji: "🍌", category: "Fruits" },
  { id: "apple", name: "Shimla Apple", detail: "1 kg", price: 180, emoji: "🍎", category: "Fruits" },
  { id: "mango", name: "Alphonso Mango", detail: "1 kg", price: 240, emoji: "🥭", category: "Fruits" },
  { id: "orange", name: "Orange", detail: "1 kg", price: 90, emoji: "🍊", category: "Fruits" },
  { id: "grapes", name: "Green Grapes", detail: "500 g", price: 70, emoji: "🍇", category: "Fruits" },
  { id: "watermelon", name: "Watermelon", detail: "1 pc", price: 60, emoji: "🍉", category: "Fruits" },
  { id: "pineapple", name: "Pineapple", detail: "1 pc", price: 80, emoji: "🍍", category: "Fruits" },
  { id: "strawberry", name: "Strawberry", detail: "200 g", price: 120, emoji: "🍓", category: "Fruits" },
  { id: "kiwi", name: "Kiwi", detail: "3 pcs", price: 75, emoji: "🥝", category: "Fruits" },
  { id: "pear", name: "Pear", detail: "500 g", price: 90, emoji: "🍐", category: "Fruits" },
];

export const PRODUCTS = [...VEGETABLES, ...FRUITS];

export const CATEGORIES = [ALL_CATEGORIES, "Daily basics", "Leafy greens", "Root vegetables", "Seasonal"];

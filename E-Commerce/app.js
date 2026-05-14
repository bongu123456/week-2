// app.js

import { getAllProducts, searchProducts } from "./product.js";

import {
  addToCart,
  getCartItems,
  getCartTotal,
  updateQuantity,
  removeFromCart
} from "../cart.js";

import { processPayment } from "./payment.js";

console.log("=== E-Commerce Store ===");

// Browse products
console.log("\nAll Products:");
console.log(getAllProducts());

// Search product
console.log("\nSearching for Phone:");
console.log(searchProducts("phone"));

// Add to cart
console.log("\n=== Adding to Cart ===");
console.log(addToCart(1, 2));
console.log(addToCart(3, 3));
console.log(addToCart(1, 1));

// View cart
console.log("\n=== Current Cart ===");
console.log(getCartItems());
console.log("Cart Total:", getCartTotal());

// Update quantity
console.log("\n=== Updating Quantity ===");
console.log(updateQuantity(1, 2));

// Remove item
console.log("\n=== Removing Item ===");
console.log(removeFromCart(3));

// Updated cart
console.log("\n=== Updated Cart ===");
console.log(getCartItems());
console.log("Cart Total:", getCartTotal());

// Checkout
console.log("\n=== Checkout ===");
const order = processPayment("upi", "WELCOME10");
console.log(order);

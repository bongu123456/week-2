// cart.js

import { getProductById, checkStock } from "./product.js";

let cartItems = [];

// Add to cart
export function addToCart(productId, quantity) {
  const product = getProductById(productId);

  if (!product) {
    return "Product not found!";
  }

  if (!checkStock(productId, quantity)) {
    return "Not enough stock available!";
  }

  let existingItem = cartItems.find(function (item) {
    return item.productId === productId;
  });

  if (existingItem) {
    existingItem.quantity += quantity;
    return "Quantity updated in cart!";
  } else {
    cartItems.push({ productId, quantity });
    return "Item added to cart!";
  }
}

// Remove from cart
export function removeFromCart(productId) {
  cartItems = cartItems.filter(function (item) {
    return item.productId !== productId;
  });

  return "Item removed from cart!";
}

// Update quantity
export function updateQuantity(productId, newQuantity) {
  if (!checkStock(productId, newQuantity)) {
    return "Not enough stock for update!";
  }

  let item = cartItems.find(function (i) {
    return i.productId === productId;
  });

  if (item) {
    item.quantity = newQuantity;
    return "Quantity updated successfully!";
  }

  return "Item not found in cart!";
}

// Get cart items with full product details
export function getCartItems() {
  return cartItems.map(function (item) {
    const product = getProductById(item.productId);

    return {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: item.quantity
    };
  });
}

// Get cart total
export function getCartTotal() {
  let total = 0;

  cartItems.forEach(function (item) {
    const product = getProductById(item.productId);
    total += product.price * item.quantity;
  });

  return total;
}

// clear cart
export function clearCart() {
  cartItems = [];
}

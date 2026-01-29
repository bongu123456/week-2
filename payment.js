// payment.js

import { reduceStock } from "./product.js";
import { getCartItems, getCartTotal, clearCart } from "./cart.js";
import { applyDiscount } from "./discount.js";

// Validate payment method
export function validatePaymentMethod(method) {
  return method === "card" || method === "upi" || method === "cod";
}

// Generate Order ID
function generateOrderId() {
  return "ORD" + Date.now();
}

// Process Payment
export function processPayment(paymentMethod, couponCode = null) {
  const items = getCartItems();
  let subtotal = getCartTotal();

  if (items.length === 0) {
    return { status: "failed", message: "Cart is empty!" };
  }

  if (!validatePaymentMethod(paymentMethod)) {
    return { status: "failed", message: "Invalid payment method!" };
  }

  let discountDetails = {
    discount: 0,
    finalTotal: subtotal
  };

  if (couponCode) {
    discountDetails = applyDiscount(subtotal, couponCode, items);
  }

  // Reduce stock
  items.forEach(function (item) {
    reduceStock(item.id, item.quantity);
  });

  // Clear cart
  clearCart();

  return {
    orderId: generateOrderId(),
    items: items,
    subtotal: subtotal,
    discount: discountDetails.discount,
    total: discountDetails.finalTotal,
    paymentMethod: paymentMethod,
    status: "success",
    message: "Payment Successful!"
  };
}

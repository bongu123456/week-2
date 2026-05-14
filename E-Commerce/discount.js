// discount.js

const coupons = {
    WELCOME10: { type: "percentage", value: 10, minAmount: 1000 },
    FLAT500: { type: "flat", value: 500, minAmount: 5000 },
    ELECTRONICS20: {
      type: "percentage",
      value: 20,
      minAmount: 10000,
      category: "electronics"
    }
  };
  
  // Validate coupon
  export function validateCoupon(couponCode, cartTotal, cartItems) {
    const coupon = coupons[couponCode];
  
    if (!coupon) {
      return { valid: false, message: "Invalid Coupon Code!" };
    }
  
    if (cartTotal < coupon.minAmount) {
      return { valid: false, message: "Minimum amount not reached!" };
    }
  
    return { valid: true, message: "Coupon Applied Successfully!" };
  }
  
  // Calculate discount amount
  export function calculateDiscount(couponCode, cartTotal) {
    const coupon = coupons[couponCode];
  
    if (coupon.type === "percentage") {
      return (cartTotal * coupon.value) / 100;
    }
  
    if (coupon.type === "flat") {
      return coupon.value;
    }
  
    return 0;
  }
  
  // Apply discount
  export function applyDiscount(cartTotal, couponCode, cartItems) {
    const result = validateCoupon(couponCode, cartTotal, cartItems);
  
    if (!result.valid) {
      return {
        originalTotal: cartTotal,
        discount: 0,
        finalTotal: cartTotal,
        message: result.message
      };
    }
  
    const discount = calculateDiscount(couponCode, cartTotal);
  
    return {
      originalTotal: cartTotal,
      discount: discount,
      finalTotal: cartTotal - discount,
      message: "Discount Applied!"
    };
  }
  
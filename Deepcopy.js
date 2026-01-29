// Given object
const order = {
    orderId: "ORD1001",
    customer: {
      name: "Anita",
      address: {
        city: "Hyderabad",
        pincode: 500085
      }
    },
    items: [
      { product: "Laptop", price: 70000 }
    ]
  };
  
  // 1️⃣ Create deep copy
  const orderCopy = structuredClone(order);
  
  // 2️⃣ Modify copied object
  orderCopy.customer.address.city = "Bengaluru";
  orderCopy.items[0].price = 65000;
  
  // 3️⃣ Verify both objects
  console.log("Original Order:", order);
  console.log("Copied Order:", orderCopy);
  
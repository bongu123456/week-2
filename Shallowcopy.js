// Given object
const user = {
    id: 101,
    name: "Ravi",
    preferences: {
      theme: "dark",
      language: "en"
    }
  };
  
  // 1️⃣ Create a shallow copy
  const userCopy = { ...user };   // using spread operator
  
  // 2️⃣ Change values in copied object
  userCopy.name = "Charan";              // primitive change
  userCopy.preferences.theme = "light";  // nested object change
  
  // 3️⃣ Log both objects
  console.log("Original User:", user);
  console.log("Copied User:", userCopy);
  
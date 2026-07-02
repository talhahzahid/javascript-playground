const original = {
  name: "Ali",
  address: {
    city: "Karachi"
  }
};

// Shallow Copy
const shallow = { ...original };
    
// 1. Top-level property change
shallow.name = "Ahmed";

console.log(original.name); // Ali ❌ Change nahi hua
console.log(shallow.name);  // Ahmed

// 2. Nested object change
shallow.address.city = "Lahore";

console.log(original.address.city); // Lahore ✅ Change ho gaya
console.log(shallow.address.city);  // Lahore
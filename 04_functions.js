/**
 JavaScript Practice Lab - 04: Functions & Scope
  Run this directly in terminal:
   node js/04_functions.js

 */

console.log("\n" + "=".repeat(60));
console.log(" Topic 04: Functions & Scope in JavaScript");
console.log("=".repeat(60));

// 1. FUNCTION DECLARATION (Hoisted)
console.log("\n--- 1. Function Declaration ---");
function greetUser(name = "Coder") {
  return `Hello, ${name}! Ready to master JavaScript?`;
}
console.log(greetUser("Alice"));
console.log(greetUser()); // uses default parameter

// 2. FUNCTION EXPRESSION
console.log("\n--- 2. Function Expression ---");
const calculateArea = function (width, height) {
  return width * height;
};
console.log(`Rectangle area (10 x 5) = ${calculateArea(10, 5)} sq units`);

// 3. ARROW FUNCTIONS (ES6 =>)
console.log("\n--- 3. Arrow Functions ---");
// Single line arrow function with implicit return
const square = (n) => n * n;
console.log(`Square of 8 = ${square(8)}`);

// Multi-line arrow function
const formatCurrency = (amount, currency = "USD") => {
  const symbol = currency === "INR" ? "₹" : "$";
  return `${symbol}${amount.toFixed(2)}`;
};
console.log(`Price in USD: ${formatCurrency(49.9)}`);
console.log(`Price in INR: ${formatCurrency(3999, "INR")}`);

// 4. REST PARAMETERS & SPREAD (...args)
console.log("\n--- 4. Rest Parameters (Variable Arguments) ---");
function sumAllNumbers(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}
console.log(`Sum of (10, 20, 30, 40) = ${sumAllNumbers(10, 20, 30, 40)}`);
console.log(`Sum of (5, 15)           = ${sumAllNumbers(5, 15)}`);

// 5. HIGHER-ORDER FUNCTIONS & CALLBACKS
console.log("\n--- 5. Callback Functions & Higher-Order Functions ---");
function processUserOrder(orderId, callback) {
  console.log(`  Processing Order #${orderId}...`);
  // Calling the callback function passed as argument
  const status = callback(orderId);
  console.log(`  Callback result: ${status}`);
}

processUserOrder("ORD-9021", (id) => `Receipt sent for ${id} via Email!`);

// 6. CLOSURE EXAMPLE (Function remembering its lexical scope)
console.log("\n--- 6. Closures in Action ---");
function createCounter(initialValue = 0) {
  let count = initialValue;
  return {
    increment: () => ++count,
    decrement: () => --count,
    getValue: () => count
  };
}

const myCounter = createCounter(10);
console.log(`Initial Counter: ${myCounter.getValue()}`);
console.log(`After +1       : ${myCounter.increment()}`);
console.log(`After +1 again : ${myCounter.increment()}`);
console.log(`After -1       : ${myCounter.decrement()}`);

console.log("\n" + "=".repeat(60));
console.log(" Topic 04 Completed successfully in Terminal!");
console.log("=".repeat(60) + "\n");

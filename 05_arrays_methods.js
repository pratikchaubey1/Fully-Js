/**
 
 JavaScript Practice Lab - 05: Arrays & Array Methods
  
  Run this directly in terminal:
   node js/05_arrays_methods.js
 
 */

console.log("\n" + "=".repeat(60));
console.log("📦 Topic 05: Arrays & Modern Array Methods");
console.log("=".repeat(60));

// 1. BASIC ARRAY OPERATIONS (push, pop, shift, unshift)
console.log("\n--- 1. Basic Array Manipulation ---");
let fruits = ["Apple", "Banana", "Orange"];
console.log("Initial array :", fruits);

fruits.push("Mango");        // adds to end
console.log("After push()  :", fruits);

const lastFruit = fruits.pop(); // removes from end
console.log(`Popped "${lastFruit}", array is now:`, fruits);

fruits.unshift("Strawberry"); // adds to beginning
console.log("After unshift():", fruits);

const firstFruit = fruits.shift(); // removes from beginning
console.log(`Shifted "${firstFruit}", array is now:`, fruits);

// 2. MODERN ITERATION: map(), filter(), reduce()
console.log("\n--- 2. map(), filter(), and reduce() (The Big 3) ---");
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("Original numbers:", numbers);

// map: transform each element
const doubled = numbers.map((n) => n * 2);
console.log("map()   -> Doubled numbers:", doubled);

// filter: keep only elements matching condition
const evens = numbers.filter((n) => n % 2 === 0);
console.log("filter()-> Even numbers   :", evens);

// reduce: accumulate array into a single value
const totalSum = numbers.reduce((accumulator, current) => accumulator + current, 0);
console.log("reduce()-> Total sum (1..10):", totalSum);

// 3. SEARCHING: find(), findIndex(), includes(), some(), every()
console.log("\n--- 3. Search & Test Methods ---");
const users = [
  { id: 1, name: "Alice", active: true, role: "developer" },
  { id: 2, name: "Bob", active: false, role: "designer" },
  { id: 3, name: "Charlie", active: true, role: "developer" },
  { id: 4, name: "Diana", active: true, role: "manager" }
];

const foundUser = users.find((u) => u.name === "Charlie");
console.log("find('Charlie'):", foundUser);

const hasInactiveUser = users.some((u) => !u.active);
console.log("some() inactive user exists?", hasInactiveUser);

const allActive = users.every((u) => u.active);
console.log("every() user is active?", allActive);

const fruitNames = ["Apple", "Banana", "Cherry"];
console.log("fruitNames.includes('Banana'):", fruitNames.includes("Banana"));
console.log("fruitNames.includes('Grapes'):", fruitNames.includes("Grapes"));

// 4. DESTRUCTURING & SPREAD OPERATOR
console.log("\n--- 4. Array Destructuring & Spread Operator ---");
const [primaryColor, secondaryColor, ...otherColors] = ["Red", "Green", "Blue", "Yellow", "Purple"];
console.log("Primary color  :", primaryColor);
console.log("Secondary color:", secondaryColor);
console.log("Other colors   :", otherColors);

// Merging arrays with spread
const frontEndStack = ["HTML", "CSS", "JS", "React"];
const backEndStack = ["Node.js", "Express", "MongoDB"];
const fullStack = [...frontEndStack, ...backEndStack];
console.log("Full Stack merged:", fullStack.join(" + "));

console.log("\n" + "=".repeat(60));
console.log(" Topic 05 Completed successfully in Terminal!");
console.log("=".repeat(60) + "\n");

/**
  YOUR PERSONAL JAVASCRIPT PLAYGROUND (Practice Here!)
  You can write any JavaScript code in this file!

  HOW TO RUN THIS FILE IN THE TERMINAL:
    Option 1: node js/playground.js
    Option 2: npm run playground
   Option 3: npm run dev          (Auto-reloads whenever you save this file!)

 */

console.log("\n==================================================");
console.log(" Welcome to your JavaScript Practice Playground!");
console.log("==================================================\n");

// 💡 Try editing the code below or writing your own code:

const myName = "Explorer";
const today = new Date().toLocaleDateString();

console.log(`Hello, ${myName}!`);
console.log(`Practice date: ${today}`);

// Example Mini-Exercise 1: Calculate sum of numbers
function calculateSum(numbers) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}

const myNumbers = [10, 25, 45, 120];
console.log("\nNumbers :", myNumbers);
console.log("Sum     :", calculateSum(myNumbers));

// Example Mini-Exercise 2: Filter words longer than 5 letters
const words = ["code", "terminal", "javascript", "node", "practice", "web"];
const longWords = words.filter((w) => w.length > 5);
console.log("\nWords longer than 5 characters:", longWords);

//  TODO FOR YOU:
// 1. Create a function that reverses a string.
// 2. Write an object representing your favorite movie or book.
// 3. Save this file and watch the output update in your terminal!

console.log("\ Playground executed successfully. Happy Coding!\n");

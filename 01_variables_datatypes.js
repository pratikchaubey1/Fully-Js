/**
 
  JavaScript Practice Lab - 01: Variables & Data Types
  
  Run this directly in terminal:
  node js/01_variables_datatypes.js
  
 */

console.log("\n" + "=".repeat(60));
console.log(" Topic 01: Variables & Data Types in JavaScript");
console.log("=".repeat(60));

// 1. VARIABLE DECLARATIONS (var, let, const)
console.log("\n--- 1. Variable Declarations (let & const) ---");

// 'let' is used for variables that can change over time
let studentName = "Alex";
let practiceDay = 1;
console.log("Original studentName:", studentName);
studentName = "Rahul"; // reassigning let
console.log("Updated studentName :", studentName);

// 'const' is used for constant values that should NOT be reassigned
const courseName = "JavaScript Mastery";
console.log("Course Name (const) :", courseName);
// courseName = "Python"; // ❌ Error: Assignment to constant variable!

// 2. PRIMITIVE DATA TYPES
console.log("\n--- 2. Primitive Data Types in JavaScript ---");

const myString = "Hello, Terminal!";         // String
const myNumber = 42;                         // Number (integer or float)
const myFloat = 99.99;                       // Number (floating point)
const isStudent = true;                      // Boolean (true / false)
let emptyBox = null;                         // Null (intentional absence of value)
let notAssignedYet;                          // Undefined (variable declared but not assigned)
const uniqueId = Symbol("id123");            // Symbol (unique identifier)
const bigNumber = 9007199254740991n;         // BigInt (for very large integers)

console.log(`String     : "${myString}"  -> typeof: ${typeof myString}`);
console.log(`Number     : ${myNumber}           -> typeof: ${typeof myNumber}`);
console.log(`Float      : ${myFloat}        -> typeof: ${typeof myFloat}`);
console.log(`Boolean    : ${isStudent}          -> typeof: ${typeof isStudent}`);
console.log(`Null       : ${emptyBox}          -> typeof: ${typeof emptyBox} (historical JS quirk: reports 'object')`);
console.log(`Undefined  : ${notAssignedYet}     -> typeof: ${typeof notAssignedYet}`);
console.log(`Symbol     : ${uniqueId.toString()}  -> typeof: ${typeof uniqueId}`);
console.log(`BigInt     : ${bigNumber}n -> typeof: ${typeof bigNumber}`);

// 3. TEMPLATE LITERALS (Backticks ``)
console.log("\n--- 3. Template Literals & String Interpolation ---");
const greeting = `Hello ${studentName}! Welcome to Day ${practiceDay} of ${courseName}.`;
console.log(greeting);

// Multi-line string with template literals
const multiLine = `
  Tips for JavaScript Practice:
  - Write code daily in playground.js
  - Always run and verify in the terminal!
  - Master console.log() for debugging
`;
console.log(multiLine);

// 4. TYPE CONVERSIONS (Coercion vs Explicit)
console.log("--- 4. Type Conversion Examples ---");
const strNum = "100";
const actualNum = Number(strNum);
console.log(`"100" converted to Number : ${actualNum} (type: ${typeof actualNum})`);

const count = 50;
const convertedStr = String(count);
console.log(`50 converted to String    : "${convertedStr}" (type: ${typeof convertedStr})`);

const boolZero = Boolean(0);       // 0 is falsy
const boolOne = Boolean(1);        // non-zero is truthy
console.log(`Boolean(0) -> ${boolZero} (Falsy) | Boolean(1) -> ${boolOne} (Truthy)`);

console.log("\n" + "=".repeat(60));
console.log(" Topic 01 Completed successfully in Terminal!");
console.log("=".repeat(60) + "\n");

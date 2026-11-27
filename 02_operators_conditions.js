/**
 
  JavaScript Practice Lab - 02: Operators & Conditionals
  
  Run this directly in terminal:
    node js/02_operators_conditions.js
  
 */

console.log("\n" + "=".repeat(60));
console.log("⚡ Topic 02: Operators & Control Flow (Conditionals)");
console.log("=".repeat(60));

// 1. ARITHMETIC OPERATORS
console.log("\n--- 1. Arithmetic Operators ---");
const a = 15;
const b = 4;
console.log(`${a} + ${b}  = ${a + b}  (Addition)`);
console.log(`${a} - ${b}  = ${a - b}  (Subtraction)`);
console.log(`${a} * ${b}  = ${a * b}  (Multiplication)`);
console.log(`${a} / ${b}  = ${a / b} (Division)`);
console.log(`${a} % ${b}  = ${a % b}   (Remainder / Modulus)`);
console.log(`${a} ** ${b} = ${a ** b} (Exponentiation 15^4)`);

// 2. COMPARISON OPERATORS (== vs ===)
console.log("\n--- 2. Comparison: Loose (==) vs Strict (===) ---");
console.log(`5 == "5"   : ${5 == "5"}   (Loose: converts types)`);
console.log(`5 === "5"  : ${5 === "5"}  (Strict: checks value AND type -> Recommended!)`);
console.log(`null == undefined : ${null == undefined}`);
console.log(`null === undefined: ${null === undefined}`);

// 3. LOGICAL OPERATORS (&&, ||, !, ??)
console.log("\n--- 3. Logical Operators ---");
const hasTicket = true;
const hasIdProof = true;
const isVip = false;

const canEnterClub = (hasTicket && hasIdProof) || isVip;
console.log(`Can enter club? (hasTicket && hasIdProof) || isVip => ${canEnterClub}`);

// Nullish Coalescing (??) - returns right-hand operand only if left is null or undefined
let userNickName = null;
const displayName = userNickName ?? "Anonymous Guest";
console.log(`Nullish Coalescing (??) fallback name: "${displayName}"`);

// 4. IF / ELSE IF / ELSE
console.log("\n--- 4. If / Else If / Else Decision Making ---");
const score = 87;
let grade;

if (score >= 90) {
  grade = "A+ (Outstanding)";
} else if (score >= 80) {
  grade = "A (Very Good)";
} else if (score >= 70) {
  grade = "B (Good)";
} else if (score >= 50) {
  grade = "C (Pass)";
} else {
  grade = "F (Need more practice)";
}
console.log(`Score: ${score}/100 => Final Grade: ${grade}`);

// 5. TERNARY OPERATOR (condition ? trueVal : falseVal)
console.log("\n--- 5. Ternary Operator (One-liner condition) ---");
const age = 19;
const canVote = age >= 18 ? "Eligible to vote 🗳️" : "Not eligible to vote 🚫";
console.log(`Age ${age}: ${canVote}`);

// 6. SWITCH CASE
console.log("\n--- 6. Switch Case Statement ---");
const dayNumber = 3;
let dayName;

switch (dayNumber) {
  case 1:
    dayName = "Monday - Week starts!";
    break;
  case 2:
    dayName = "Tuesday - Coding flow";
    break;
  case 3:
    dayName = "Wednesday - Midweek practice!";
    break;
  case 4:
    dayName = "Thursday - Debugging sessions";
    break;
  case 5:
    dayName = "Friday - Project deployment";
    break;
  case 6:
  case 7:
    dayName = "Weekend - Hackathon & Rest!";
    break;
  default:
    dayName = "Invalid Day Number";
}
console.log(`Day #${dayNumber} is: ${dayName}`);

console.log("\n" + "=".repeat(60));
console.log(" Topic 02 Completed successfully in Terminal!");
console.log("=".repeat(60) + "\n");

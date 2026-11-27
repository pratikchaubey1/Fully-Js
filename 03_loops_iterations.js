/**
  
   JavaScript Practice Lab - 03: Loops & Iterations
 
  Run this directly in terminal:
    node js/03_loops_iterations.js
  
 */

console.log("\n" + "=".repeat(60));
console.log("🔄 Topic 03: Loops & Iteration in JavaScript");
console.log("=".repeat(60));

// 1. STANDARD FOR LOOP
console.log("\n--- 1. Standard For Loop (Counting 1 to 5) ---");
let countingOutput = [];
for (let i = 1; i <= 5; i++) {
  countingOutput.push(`Step #${i}`);
}
console.log(countingOutput.join(" -> "));

// Multiplication table for 7
console.log("\nMultiplication table for 7:");
for (let i = 1; i <= 5; i++) {
  console.log(`  7 x ${i} = ${7 * i}`);
}

// 2. WHILE LOOP
console.log("\n--- 2. While Loop (Simulating Countdown) ---");
let countdown = 3;
while (countdown > 0) {
  console.log(`  ⏳ T-minus ${countdown}...`);
  countdown--;
}
console.log("   Lift off!");

// 3. DO...WHILE LOOP (Executes at least once)
console.log("\n--- 3. Do...While Loop ---");
let attempt = 1;
do {
  console.log(`  Attempt ${attempt}: Checking server status... (Success!)`);
  attempt++;
} while (attempt <= 1);

// 4. FOR...OF LOOP (Iterating over arrays and strings)
console.log("\n--- 4. For...of Loop (Iterating over array elements) ---");
const programmingLanguages = ["JavaScript", "Python", "Rust", "Go", "TypeScript"];
for (const [index, lang] of programmingLanguages.entries()) {
  console.log(`  [${index + 1}] Language: ${lang}`);
}

// 5. FOR...IN LOOP (Iterating over object keys)
console.log("\n--- 5. For...in Loop (Iterating over object properties) ---");
const laptopConfig = {
  brand: "ThinkPad",
  ram: "32GB",
  cpu: "Intel Core i7",
  storage: "1TB SSD"
};

for (const key in laptopConfig) {
  console.log(`  ${key.toUpperCase().padEnd(8)}: ${laptopConfig[key]}`);
}

// 6. BREAK & CONTINUE
console.log("\n--- 6. Break & Continue Statements ---");
console.log("Skipping 3 (continue), stopping before 6 (break):");
const loopResults = [];
for (let i = 1; i <= 10; i++) {
  if (i === 3) continue; // skip 3
  if (i === 6) break;    // stop before 6
  loopResults.push(i);
}
console.log("  Resulting sequence:", loopResults.join(", "));

console.log("\n" + "=".repeat(60));
console.log(" Topic 03 Completed successfully in Terminal!");
console.log("=".repeat(60) + "\n");

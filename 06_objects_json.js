/**
   JavaScript Practice Lab - 06: Objects & JSON
  Run this directly in terminal:
    node js/06_objects_json.js
 
 */

console.log("\n" + "=".repeat(60));
console.log("🗂️ Topic 06: Objects & JSON in JavaScript");
console.log("=".repeat(60));

// 1. CREATING OBJECTS & ACCESSING PROPERTIES
console.log("\n--- 1. Object Properties & Methods ---");
const developer = {
  firstName: "Arun",
  lastName: "Kumar",
  experienceYears: 3,
  skills: ["JavaScript", "Node.js", "Git"],
  address: {
    city: "Bengaluru",
    country: "India"
  },
  // Method inside object
  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  },
  intro() {
    return `Hi, I'm ${this.getFullName()} with ${this.experienceYears} years in ${this.skills[0]}.`;
  }
};

console.log("Full Name       :", developer.getFullName());
console.log("Dot notation    :", developer.address.city);
console.log("Bracket notation:", developer["experienceYears"], "years");
console.log("Intro method    :", developer.intro());

// 2. OBJECT DESTRUCTURING & OPTIONAL CHAINING
console.log("\n--- 2. Destructuring & Optional Chaining ---");
const { firstName, skills, address: { city } } = developer;
console.log(`Destructured: Name = ${firstName}, City = ${city}, Skills = ${skills.join(", ")}`);

// Optional Chaining (?.) prevents runtime error if property doesn't exist
console.log("Safe check with optional chaining:", developer?.social?.github ?? "No github profile specified");

// 3. OBJECT UTILITIES (keys, values, entries)
console.log("\n--- 3. Object Static Methods ---");
const systemStats = {
  os: "Windows",
  runtime: "Node.js",
  status: "Active"
};

console.log("Object.keys()   :", Object.keys(systemStats));
console.log("Object.values() :", Object.values(systemStats));
console.log("Object.entries():", Object.entries(systemStats));

// 4. JSON SERIALIZATION & PARSING
console.log("\n--- 4. JSON (JavaScript Object Notation) ---");
const originalData = {
  sessionId: "SESSION-992",
  timestamp: new Date().toISOString(),
  logged: true,
  topicsLearned: ["Variables", "Loops", "Functions", "Arrays", "Objects"]
};

// Convert JS Object to JSON String
const jsonString = JSON.stringify(originalData, null, 2);
console.log("JSON.stringify output:\n" + jsonString);

// Convert JSON String back to JS Object
const parsedObject = JSON.parse(jsonString);
console.log(`\nParsed back to JS Object -> Session ID: ${parsedObject.sessionId}, Learned: ${parsedObject.topicsLearned.length} topics`);

console.log("\n" + "=".repeat(60));
console.log(" Topic 06 Completed successfully in Terminal!");
console.log("=".repeat(60) + "\n");

/**
  JavaScript Practice Lab - 07: Asynchronous JS, Promises & Async/Await
 Run this directly in terminal:
 *   node js/07_async_promises.js
 
 */

console.log("\n" + "=".repeat(60));
console.log("⏱️ Topic 07: Asynchronous JavaScript (Promises & Async/Await)");
console.log("=".repeat(60));

// Helper function to simulate network delay with Promise
function simulateFetchUser(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        resolve({
          userId: userId,
          username: `dev_user_${userId}`,
          email: `user${userId}@practice.lab`,
          role: "JavaScript Explorer"
        });
      } else {
        reject(new Error("Invalid User ID! Must be greater than 0."));
      }
    }, 400); // 400ms delay
  });
}

function simulateFetchUserPosts(username) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 101, title: "My First JavaScript Script in Terminal" },
        { id: 102, title: "Mastering Array Methods: Map, Filter, Reduce" },
        { id: 103, title: "Why Async/Await makes code clean" }
      ]);
    }, 300);
  });
}

// 1. PROMISE CONSUMPTION WITH .then() and .catch()
console.log("\n--- 1. Using .then() and .catch() ---");
console.log("Fetching user data asynchronously...");

simulateFetchUser(1)
  .then((user) => {
    console.log(" Promise Resolved:", user);
    return simulateFetchUserPosts(user.username);
  })
  .then((posts) => {
    console.log(` Loaded ${posts.length} posts for the user:`);
    posts.forEach((p) => console.log(`   - [ID ${p.id}] ${p.title}`));
  })
  .catch((err) => {
    console.error("❌ Error caught:", err.message);
  })
  .finally(async () => {
    // 2. MODERN ASYNC / AWAIT
    console.log("\n--- 2. Modern Async / Await Pattern ---");
    await runAsyncWorkflow();
  });

async function runAsyncWorkflow() {
  try {
    console.log("Starting async/await execution sequence...");

    console.log("  Step 1: Requesting profile for user #2...");
    const user = await simulateFetchUser(2);
    console.log(`  Step 1 Done: Received ${user.username} (${user.role})`);

    console.log("  Step 2: Requesting posts...");
    const posts = await simulateFetchUserPosts(user.username);
    console.log(`  Step 2 Done: Found ${posts.length} articles`);

    console.log("\n--- 3. Promise.all() for Concurrent Requests ---");
    console.log("Fetching User #3 and User #4 at the exact same time...");
    const startTime = Date.now();
    const [u3, u4] = await Promise.all([simulateFetchUser(3), simulateFetchUser(4)]);
    const elapsed = Date.now() - startTime;
    console.log(`  Both fetched concurrently in ${elapsed}ms:`);
    console.log(`  -> User 3: ${u3.username}`);
    console.log(`  -> User 4: ${u4.username}`);

    console.log("\n" + "=".repeat(60));
    console.log(" Topic 07 Completed successfully in Terminal!");
    console.log("=".repeat(60) + "\n");
  } catch (error) {
    console.error("Async Workflow Error:", error.message);
  }
}

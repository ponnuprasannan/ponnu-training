import logStep, { fetchJSON } from "./asynchronousJavaScript.js";


// ===== CALL STACK =====
// main() calls runDemo(), which calls logStep().
function runDemo() {
  logStep("1. Program started (synchronous, on the call stack)");
}


// ===== CALLBACKS =====
// We pass a function to another function to run later.
function printTitles(posts, callback) {
  posts.forEach(post => callback(post.title));
}


// ===== MICROTASKS vs TASKS + EVENT LOOP =====
function queueDemo() {
  // TASK (macrotask): goes to the task queue.
  setTimeout(() => logStep("4. setTimeout callback (task)"), 0);

  // MICROTASK: Promise callbacks go to the microtask queue.
  Promise.resolve().then(() => logStep("3. Promise.then callback (microtask)"));

  logStep("2. Synchronous code finished first");
}


// ===== ASYNC / AWAIT =====
async function loadDashboard(userId) {

  // ===== PROMISE.ALL =====
  // Runs both requests at the SAME TIME (faster than one by one).
  // If ANY request fails, Promise.all rejects immediately.
  const [user, posts] = await Promise.all([
    fetchJSON(`/users/${userId}`),
    fetchJSON(`/posts?userId=${userId}&_limit=3`),
  ]);

  logStep(`5. Loaded user: ${user.name}`);
  printTitles(posts, title => console.log("   - " + title)); // callback in action

  // ===== PROMISE.ALLSETTLED =====
  // Waits for ALL requests, even if some fail.
  // Never rejects. Each result has a status: "fulfilled" or "rejected".
  const results = await Promise.allSettled([
    fetchJSON("/comments/1"),
    fetchJSON("/this-does-not-exist"), // will fail on purpose
  ]);

  logStep("6. allSettled results:");
  results.forEach(r => {
    if (r.status === "fulfilled") console.log("   ✅ Success");
    else console.log("   ❌ Failed:", r.reason.message);
  });

  // ===== ERROR PROPAGATION =====
  // This fails inside fetchJSON. We don't catch it here,
  // so the error travels UP to the caller (main).
  await fetchJSON("/broken-url");
}


// ===== ENTRY POINT =====
async function main() {
  runDemo();
  queueDemo();

  // ===== ERROR PROPAGATION (catching) =====
  try {
    await loadDashboard(1);
  } catch (error) {
    logStep(`7. Error caught in main: ${error.message}`);
  } finally {
    logStep("8. Done (finally always runs)");
  }
}

main();
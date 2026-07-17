const cron = require("node-cron");

function getIndianTime() {
  return new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "full",
    timeStyle: "long",
  });
}

console.log("======================================");
console.log("Cron Scheduler Loaded");
console.log("Server Started At (IST):", getIndianTime());
console.log("======================================");

// Runs every minute
cron.schedule(
  "* * * * *",
  () => {
    console.log("------------------------------------------------");
    console.log("Cron Triggered");
    console.log("Indian Time:", getIndianTime());
    console.log("UTC Time:", new Date().toISOString());
    console.log("Process ID:", process.pid);
    console.log(
      "Memory Usage:",
      (process.memoryUsage().rss / 1024 / 1024).toFixed(2),
      "MB"
    );
    console.log("------------------------------------------------");
  },
  {
    timezone: "Asia/Kolkata",
  }
);

console.log("Cron Job Registered Successfully");
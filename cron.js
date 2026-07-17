const cron = require("node-cron");

console.log("======================================");
console.log("Cron Scheduler Loaded");
console.log("Server Started At:", new Date().toLocaleString());
console.log("======================================");

// Runs every minute
cron.schedule("* * * * *", () => {
    console.log("------------------------------------------------");
    console.log("Cron Triggered");
    console.log("Time:", new Date().toLocaleString());
    console.log("ISO:", new Date().toISOString());
    console.log("Process ID:", process.pid);
    console.log("Memory Usage:", process.memoryUsage().rss / 1024 / 1024, "MB");
    console.log("------------------------------------------------");
});

console.log("Cron Job Registered Successfully");
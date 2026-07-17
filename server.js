const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

// Load Cron Jobs
require("./cron");

app.get("/", (req, res) => {
    console.log("GET / hit at", new Date().toLocaleString());

    res.json({
        success: true,
        message: "Render Cron Test Running",
        serverTime: new Date(),
        processId: process.pid
    });
});

app.get("/health", (req, res) => {
    res.json({
        status: "UP",
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        timestamp: new Date()
    });
});

app.listen(PORT, () => {
    console.log("======================================");
    console.log(`Server Running on Port ${PORT}`);
    console.log(`Started At: ${new Date().toLocaleString()}`);
    console.log(`PID: ${process.pid}`);
    console.log("======================================");
});
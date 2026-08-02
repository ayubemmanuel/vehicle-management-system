const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });

const express = require("express");
const cors = require("cors");

// Database Connection
require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();

// =============================
// Middleware
// =============================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =============================
// Serve Frontend (HTML, CSS, JS)
// =============================
app.use(express.static(path.join(__dirname, "../client")));

// =============================
// API Routes
// =============================
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);
app.use("/api/v1/vehicles", vehicleRoutes);

// =============================
// Test Route
// =============================
app.get("/api/auth/test", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Authentication route is working."
    });
});

// =============================
// Home Route
// =============================
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/index.html"));
});

app.post("/test", (req, res) => {
    console.log(req.body);

    res.json({
        success: true,
        body: req.body
    });
});
// =============================
// 404 Route
// =============================
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found."
    });
});

// =============================
// Global Error Handler
// =============================
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
});

// =============================
// Start Server
// =============================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("==================================");
    console.log("🚀 Vehicle Management API Started");
    console.log(`🌐 Server: http://localhost:${PORT}`);
    console.log("==================================");
});
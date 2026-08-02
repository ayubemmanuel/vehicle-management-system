const express = require("express");
const router = express.Router();

const {
    register,
    login
} = require("../controllers/authController");

// Register
router.post("/register", register);

// Login
router.post("/login", login);

// Test Route
router.get("/test", (req, res) => {
    res.json({
        success: true,
        message: "Authentication route is working."
    });
});

module.exports = router;
const express = require("express");
const router = express.Router();

const {
    getStatistics
} = require("../controllers/dashboardController");

router.get("/statistics", getStatistics);

module.exports = router;
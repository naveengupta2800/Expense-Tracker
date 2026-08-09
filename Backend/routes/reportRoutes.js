const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  monthlyReport,
  yearlyReport,
  expenseSummary,
  incomeSummary,
} = require("../controllers/reportController");

router.get("/monthly", protect, monthlyReport);

router.get("/yearly", protect, yearlyReport);

router.get("/expense-summary", protect, expenseSummary);

router.get("/income-summary", protect, incomeSummary);

module.exports = router;
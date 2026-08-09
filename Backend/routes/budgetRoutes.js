const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  setBudget,
  getBudget,
  deleteBudget,
  getBudgetStatus,
} = require("../controllers/budgetController");

router.post("/", protect, setBudget);

router.get("/", protect, getBudget);

router.delete("/", protect, deleteBudget);

router.get("/status", protect, getBudgetStatus);

module.exports = router;
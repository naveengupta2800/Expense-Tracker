const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  expenseByCategory,
  incomeBySource,
  monthlyExpense,
  monthlyIncome,
  topExpenses,
} = require("../controllers/analyticsController");

router.get("/expense-category", protect, expenseByCategory);

router.get("/income-source", protect, incomeBySource);

router.get("/monthly-expense", protect, monthlyExpense);

router.get("/monthly-income", protect, monthlyIncome);

router.get("/top-expenses", protect, topExpenses);

module.exports = router;
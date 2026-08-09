const Expense = require("../models/Expense");
const Income = require("../models/Income");

// ================= MONTHLY REPORT =================

exports.monthlyReport = async (req, res) => {
  try {
    const { month, year } = req.query;

    const expenses = await Expense.find({
      user: req.user.id,
    });

    const incomes = await Income.find({
      user: req.user.id,
    });

    const monthlyExpenses = expenses.filter((expense) => {
      const date = new Date(expense.date);

      return (
        date.getMonth() + 1 === Number(month) &&
        date.getFullYear() === Number(year)
      );
    });

    const monthlyIncome = incomes.filter((income) => {
      const date = new Date(income.date);

      return (
        date.getMonth() + 1 === Number(month) &&
        date.getFullYear() === Number(year)
      );
    });

    const totalExpense = monthlyExpenses.reduce(
      (sum, item) => sum + item.amount,
      0
    );

    const totalIncome = monthlyIncome.reduce(
      (sum, item) => sum + item.amount,
      0
    );

    res.status(200).json({
      success: true,
      month,
      year,
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      incomes: monthlyIncome,
      expenses: monthlyExpenses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= YEARLY REPORT =================

exports.yearlyReport = async (req, res) => {
  try {
    const { year } = req.query;

    const expenses = await Expense.find({
      user: req.user.id,
    });

    const incomes = await Income.find({
      user: req.user.id,
    });

    const yearlyExpenses = expenses.filter((expense) => {
      return new Date(expense.date).getFullYear() === Number(year);
    });

    const yearlyIncome = incomes.filter((income) => {
      return new Date(income.date).getFullYear() === Number(year);
    });

    const totalExpense = yearlyExpenses.reduce(
      (sum, item) => sum + item.amount,
      0
    );

    const totalIncome = yearlyIncome.reduce(
      (sum, item) => sum + item.amount,
      0
    );

    res.status(200).json({
      success: true,
      year,
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      incomes: yearlyIncome,
      expenses: yearlyExpenses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= EXPENSE SUMMARY =================

exports.expenseSummary = async (req, res) => {
  try {
    const expenses = await Expense.find({
      user: req.user.id,
    });

    const totalExpense = expenses.reduce(
      (sum, item) => sum + item.amount,
      0
    );

    res.status(200).json({
      success: true,
      totalExpense,
      totalTransactions: expenses.length,
      expenses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= INCOME SUMMARY =================

exports.incomeSummary = async (req, res) => {
  try {
    const incomes = await Income.find({
      user: req.user.id,
    });

    const totalIncome = incomes.reduce(
      (sum, item) => sum + item.amount,
      0
    );

    res.status(200).json({
      success: true,
      totalIncome,
      totalTransactions: incomes.length,
      incomes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
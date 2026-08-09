const Budget = require("../models/Budget");
const Expense = require("../models/Expense");

// ================= CREATE / UPDATE BUDGET =================

exports.setBudget = async (req, res) => {
  try {
    const { monthlyBudget, weeklyBudget, categoryBudget } = req.body;

    let budget = await Budget.findOne({ user: req.user.id });

    if (budget) {
      budget.monthlyBudget = monthlyBudget;
      budget.weeklyBudget = weeklyBudget;
      budget.categoryBudget = categoryBudget;

      await budget.save();

      return res.status(200).json({
        success: true,
        message: "Budget Updated Successfully",
        budget,
      });
    }

    budget = await Budget.create({
      user: req.user.id,
      monthlyBudget,
      weeklyBudget,
      categoryBudget,
    });

    res.status(201).json({
      success: true,
      message: "Budget Created Successfully",
      budget,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET BUDGET =================

exports.getBudget = async (req, res) => {
  try {
    const budget = await Budget.findOne({
      user: req.user.id,
    });

    if (!budget) {
      return res.status(404).json({
        success: false,
        message: "Budget Not Found",
      });
    }

    res.status(200).json({
      success: true,
      budget,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= DELETE BUDGET =================

exports.deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findOne({
      user: req.user.id,
    });

    if (!budget) {
      return res.status(404).json({
        success: false,
        message: "Budget Not Found",
      });
    }

    await budget.deleteOne();

    res.status(200).json({
      success: true,
      message: "Budget Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= BUDGET STATUS =================

exports.getBudgetStatus = async (req, res) => {
  try {
    const budget = await Budget.findOne({
      user: req.user.id,
    });

    if (!budget) {
      return res.status(404).json({
        success: false,
        message: "Budget Not Found",
      });
    }

    const expenses = await Expense.find({
      user: req.user.id,
    });

    const totalExpense = expenses.reduce(
      (sum, item) => sum + item.amount,
      0
    );

    const remaining = budget.monthlyBudget - totalExpense;

    let status = "Within Budget";

    if (remaining <= 0) {
      status = "Budget Exceeded";
    }

    res.status(200).json({
      success: true,
      monthlyBudget: budget.monthlyBudget,
      totalExpense,
      remainingBudget: remaining,
      status,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const Expense = require("../models/Expense");
const Income = require("../models/Income");
const Budget = require("../models/Budget");

exports.getDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    // Fetch Data
    const expenses = await Expense.find({ user: userId }).sort({ date: -1 });

    const incomes = await Income.find({ user: userId }).sort({ date: -1 });

    const budget = await Budget.findOne({ user: userId });

    // Total Expense
    const totalExpense = expenses.reduce(
      (sum, expense) => sum + expense.amount,
      0
    );

    // Total Income
    const totalIncome = incomes.reduce(
      (sum, income) => sum + income.amount,
      0
    );

    // Balance
    const totalBalance = totalIncome - totalExpense;

    // Current Month
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    // Monthly Expense
    const monthlyExpense = expenses
      .filter((expense) => {
        const date = new Date(expense.date);

        return (
          date.getMonth() === currentMonth &&
          date.getFullYear() === currentYear
        );
      })
      .reduce((sum, expense) => sum + expense.amount, 0);

    // Monthly Income
    const monthlyIncome = incomes
      .filter((income) => {
        const date = new Date(income.date);

        return (
          date.getMonth() === currentMonth &&
          date.getFullYear() === currentYear
        );
      })
      .reduce((sum, income) => sum + income.amount, 0);

    // Recent Transactions
    const recentExpenses = expenses.slice(0, 5);

    const recentIncome = incomes.slice(0, 5);

    // Budget
    const monthlyBudget = budget ? budget.monthlyBudget : 0;

    const remainingBudget = monthlyBudget - monthlyExpense;

    const expenseByCategory = expenses.reduce((acc, expense) => {
      const category = expense.category || "Uncategorized";
      acc[category] = (acc[category] || 0) + expense.amount;
      return acc;
    }, {});

    const expenseChart = Object.entries(expenseByCategory).map(
      ([category, amount]) => ({
        category,
        amount,
      })
    );

    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const lastSixMonths = Array.from({ length: 6 }, (_, index) => {
      const date = new Date(
        currentYear,
        currentMonth - (5 - index),
        1
      );

      return {
        key: `${date.getFullYear()}-${date.getMonth()}`,
        month: monthNames[date.getMonth()],
        amount: 0,
      };
    });

    const incomeByMonth = lastSixMonths.reduce((acc, item) => {
      acc[item.key] = item;
      return acc;
    }, {});

    incomes.forEach((income) => {
      const date = new Date(income.date);
      const key = `${date.getFullYear()}-${date.getMonth()}`;

      if (incomeByMonth[key]) {
        incomeByMonth[key].amount += income.amount;
      }
    });

    const incomeChart = Object.values(incomeByMonth);

    const recentTransactions = [
      ...expenses.slice(0, 5).map((expense) => ({
        _id: expense._id,
        title: expense.title,
        amount: expense.amount,
        date: expense.date,
        type: "expense",
        category: expense.category,
      })),
      ...incomes.slice(0, 5).map((income) => ({
        _id: income._id,
        title: income.source || income.title,
        amount: income.amount,
        date: income.date,
        type: "income",
        category: income.source || "Income",
      })),
    ]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);

    res.status(200).json({
      success: true,
      dashboard: {
        stats: {
          totalIncome,
          totalExpense,
          balance: totalBalance,
        },
        expenseChart,
        incomeChart,
        recentTransactions,
        monthlyBudget,
        remainingBudget,
        monthlyIncome,
        monthlyExpense,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
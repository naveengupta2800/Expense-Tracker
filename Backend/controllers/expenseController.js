const Expense = require("../models/Expense");

// ================= ADD EXPENSE =================

exports.addExpense = async (req, res) => {
  try {
    const {
      title,
      amount,
      category,
      paymentMethod,
      date,
      notes,
    } = req.body;

    const expense = await Expense.create({
      user: req.user.id,
      title,
      amount,
      category,
      paymentMethod,
      date,
      notes,
      receipt: req.file ? req.file.filename : "",
    });

    res.status(201).json({
      success: true,
      message: "Expense Added Successfully",
      expense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET ALL EXPENSES =================

exports.getExpenses = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const search = req.query.search || "";
    const category = req.query.category || "";
    const paymentMethod = req.query.paymentMethod || "";
    const sort = req.query.sort || "latest";

    let query = {
      user: req.user.id,
    };

    // Search
    if (search) {
      query.title = {
        $regex: search,
        $options: "i",
      };
    }

    // Category Filter
    if (category) {
      query.category = category;
    }

    // Payment Method Filter
    if (paymentMethod) {
      query.paymentMethod = paymentMethod;
    }

    let sortOption = {};

    switch (sort) {
      case "amount-low":
        sortOption.amount = 1;
        break;

      case "amount-high":
        sortOption.amount = -1;
        break;

      case "oldest":
        sortOption.date = 1;
        break;

      default:
        sortOption.date = -1;
    }

    const expenses = await Expense.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limit);

    const total = await Expense.countDocuments(query);

    res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalExpenses: total,
      expenses,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ================= GET SINGLE EXPENSE =================

exports.getExpenseById = async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense Not Found",
      });
    }

    res.status(200).json({
      success: true,
      expense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= UPDATE EXPENSE =================

exports.updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense Not Found",
      });
    }

    expense.title = req.body.title || expense.title;
    expense.amount = req.body.amount || expense.amount;
    expense.category = req.body.category || expense.category;
    expense.paymentMethod =
      req.body.paymentMethod || expense.paymentMethod;
    expense.date = req.body.date || expense.date;
    expense.notes = req.body.notes || expense.notes;

    if (req.file) {
      expense.receipt = req.file.filename;
    }

    await expense.save();

    res.status(200).json({
      success: true,
      message: "Expense Updated Successfully",
      expense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= DELETE EXPENSE =================

exports.deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense Not Found",
      });
    }

    await expense.deleteOne();

    res.status(200).json({
      success: true,
      message: "Expense Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
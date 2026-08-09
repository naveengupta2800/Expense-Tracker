const Income = require("../models/Income");

// ================= ADD INCOME =================

exports.addIncome = async (req, res) => {
  try {
    const { title, amount, source, date, notes } = req.body;

    const income = await Income.create({
      user: req.user.id,
      title,
      amount,
      source,
      date,
      notes,
    });

    res.status(201).json({
      success: true,
      message: "Income Added Successfully",
      income,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET ALL INCOME =================

exports.getIncomes = async (req, res) => {
  try {
    const incomes = await Income.find({
      user: req.user.id,
    }).sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: incomes.length,
      incomes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET SINGLE INCOME =================

// ================= GET ALL INCOMES =================

exports.getIncomes = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const search = req.query.search || "";
    const source = req.query.source || "";
    const sort = req.query.sort || "latest";

    let query = {
      user: req.user.id,
    };

    // Search by title
    if (search) {
      query.title = {
        $regex: search,
        $options: "i",
      };
    }

    // Filter by source
    if (source) {
      query.source = source;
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

    const incomes = await Income.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limit);

    const total = await Income.countDocuments(query);

    res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalIncomes: total,
      incomes,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ================= GET SINGLE INCOME =================

exports.getIncomeById = async (req, res) => {
  try {
    const income = await Income.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!income) {
      return res.status(404).json({
        success: false,
        message: "Income Not Found",
      });
    }

    res.status(200).json({
      success: true,
      income,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= UPDATE INCOME =================

exports.updateIncome = async (req, res) => {
  try {
    const income = await Income.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!income) {
      return res.status(404).json({
        success: false,
        message: "Income Not Found",
      });
    }

    income.title = req.body.title || income.title;
    income.amount = req.body.amount || income.amount;
    income.source = req.body.source || income.source;
    income.date = req.body.date || income.date;
    income.notes = req.body.notes || income.notes;

    await income.save();

    res.status(200).json({
      success: true,
      message: "Income Updated Successfully",
      income,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= DELETE INCOME =================

exports.deleteIncome = async (req, res) => {
  try {
    const income = await Income.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!income) {
      return res.status(404).json({
        success: false,
        message: "Income Not Found",
      });
    }

    await income.deleteOne();

    res.status(200).json({
      success: true,
      message: "Income Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
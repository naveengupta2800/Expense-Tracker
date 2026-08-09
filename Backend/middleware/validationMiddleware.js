const { body, validationResult } = require("express-validator");

// ================= VALIDATION RESULT =================

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }

  next();
};

// ================= REGISTER =================

const registerValidation = [
  body("firstName")
    .trim()
    .notEmpty()
    .withMessage("First Name is required")
    .isLength({ min: 2 })
    .withMessage("First Name must be at least 2 characters"),

  body("lastName")
    .trim()
    .notEmpty()
    .withMessage("Last Name is required")
    .isLength({ min: 2 })
    .withMessage("Last Name must be at least 2 characters"),

  body("email")
    .isEmail()
    .withMessage("Enter a valid email"),

  body("phone")
    .isLength({ min: 10, max: 10 })
    .withMessage("Phone number must be 10 digits")
    .isNumeric()
    .withMessage("Phone must contain only numbers"),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
];

// ================= LOGIN =================

const loginValidation = [
  body("email")
    .isEmail()
    .withMessage("Enter a valid email"),

  body("password")
    .notEmpty()
    .withMessage("Password is required"),
];

// ================= EXPENSE =================

const expenseValidation = [
  body("title")
    .notEmpty()
    .withMessage("Expense title is required"),

  body("amount")
    .isNumeric()
    .withMessage("Amount must be a number"),

  body("category")
    .notEmpty()
    .withMessage("Category is required"),
];

// ================= INCOME =================

const incomeValidation = [
  body("title")
    .notEmpty()
    .withMessage("Income title is required"),

  body("amount")
    .isNumeric()
    .withMessage("Amount must be a number"),

  body("source")
    .notEmpty()
    .withMessage("Income source is required"),
];

// ================= BUDGET =================

const budgetValidation = [
  body("monthlyBudget")
    .optional()
    .isNumeric()
    .withMessage("Monthly Budget must be a number"),

  body("weeklyBudget")
    .optional()
    .isNumeric()
    .withMessage("Weekly Budget must be a number"),
];

module.exports = {
  validate,
  registerValidation,
  loginValidation,
  expenseValidation,
  incomeValidation,
  budgetValidation,
};
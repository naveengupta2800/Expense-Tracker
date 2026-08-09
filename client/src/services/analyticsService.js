import api from "./api";

export const getExpenseCategory = async () => {
  return await api.get("/analytics/expense-category");
};

export const getIncomeSource = async () => {
  return await api.get("/analytics/income-source");
};

export const getMonthlyExpense = async () => {
  return await api.get("/analytics/monthly-expense");
};

export const getMonthlyIncome = async () => {
  return await api.get("/analytics/monthly-income");
};

export const getTopExpenses = async () => {
  return await api.get("/analytics/top-expenses");
};
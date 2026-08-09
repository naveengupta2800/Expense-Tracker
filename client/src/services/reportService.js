import api from "./api";

export const getMonthlyReport = (month, year) =>
  api.get(`/reports/monthly?month=${month}&year=${year}`);

export const getYearlyReport = (year) =>
  api.get(`/reports/yearly?year=${year}`);

export const getExpenseSummary = () =>
  api.get("/reports/expense-summary");

export const getIncomeSummary = () =>
  api.get("/reports/income-summary");
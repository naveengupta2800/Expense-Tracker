import api from "./api";

// Get Budget
export const getBudget = async () => {
  return await api.get("/budget");
};

// Create / Update Budget
export const setBudget = async (data) => {
  return await api.post("/budget", data);
};

// Delete Budget
export const deleteBudget = async () => {
  return await api.delete("/budget");
};

// Budget Status
export const getBudgetStatus = async () => {
  return await api.get("/budget/status");
};
import api from "./api";

// Get All Expenses
export const getExpenses = async (
  page = 1,
  search = "",
  category = "",
  paymentMethod = "",
  sort = "latest"
) => {
  return await api.get("/expenses", {
    params: {
      page,
      limit: 10,
      search,
      category,
      paymentMethod,
      sort,
    },
  });
};

// Get Single Expense
export const getExpenseById = async (id) => {
  return await api.get(`/expenses/${id}`);
};

// Add Expense
export const addExpense = async (formData) => {
  return await api.post("/expenses", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// Update Expense
export const updateExpense = async (id, formData) => {
  return await api.put(`/expenses/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// Delete Expense
export const deleteExpense = async (id) => {
  return await api.delete(`/expenses/${id}`);
};
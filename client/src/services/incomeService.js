import api from "./api";

// Get All Income
export const getIncomes = async (
  page = 1,
  search = "",
  source = "",
  sort = "latest"
) => {
  return await api.get("/income", {
    params: {
      page,
      limit: 10,
      search,
      source,
      sort,
    },
  });
};

// Get Single Income
export const getIncomeById = async (id) => {
  return await api.get(`/income/${id}`);
};

// Add Income
export const addIncome = async (data) => {
  return await api.post("/income", data);
};

// Update Income
export const updateIncome = async (id, data) => {
  return await api.put(`/income/${id}`, data);
};

// Delete Income
export const deleteIncome = async (id) => {
  return await api.delete(`/income/${id}`);
};
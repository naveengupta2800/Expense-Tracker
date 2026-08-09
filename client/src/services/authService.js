import api from "./api";

// Register
export const registerUser = async (userData) => {
  return await api.post("/auth/register", userData);
};

// Login
export const loginUser = async (userData) => {
  return await api.post("/auth/login", userData);
};

// Get Profile
export const getProfile = async () => {
  return await api.get("/auth/profile");
};

// Update Profile
export const updateProfile = async (formData) => {
  return await api.put(
    "/auth/profile/update",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
};

// Change Password
export const changePassword = async (data) => {
  return await api.put("/auth/change-password", data);
};

// Logout
export const logoutUser = async () => {
  return await api.post("/auth/logout");
};
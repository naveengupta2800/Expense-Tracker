// src/components/BudgetModal.jsx

import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import { toast } from "react-hot-toast";
import { setBudget } from "../services/budgetService";

const BudgetModal = ({ budget, onClose }) => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    monthlyBudget: "",
    weeklyBudget: "",
    categoryBudget: "",
  });

  useEffect(() => {
    if (budget) {
      setFormData({
        monthlyBudget: budget.monthlyBudget || "",
        weeklyBudget: budget.weeklyBudget || "",
        categoryBudget: budget.categoryBudget || "",
      });
    }
  }, [budget]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        ...formData,
        categoryBudget:
          formData.categoryBudget === ""
            ? {}
            : JSON.parse(formData.categoryBudget),
      };

      const res = await setBudget(payload);

      if (res.data.success) {
        toast.success(res.data.message);
        onClose();
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Unable to Save Budget"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white w-full max-w-xl rounded-2xl shadow-xl p-8 relative">

        {/* Close */}

        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-xl hover:text-red-500"
        >
          <FaTimes />
        </button>

        <h2 className="text-2xl font-bold mb-6">

          {budget
            ? "Update Budget"
            : "Create Budget"}

        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* Monthly */}

          <div>

            <label className="block mb-2 font-medium">
              Monthly Budget
            </label>

            <input
              type="number"
              name="monthlyBudget"
              required
              value={formData.monthlyBudget}
              onChange={handleChange}
              placeholder="50000"
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* Weekly */}

          <div>

            <label className="block mb-2 font-medium">
              Weekly Budget
            </label>

            <input
              type="number"
              name="weeklyBudget"
              required
              value={formData.weeklyBudget}
              onChange={handleChange}
              placeholder="10000"
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* Category */}

          <div>

            <label className="block mb-2 font-medium">
              Category Budget (JSON)
            </label>

            <textarea
              rows="5"
              name="categoryBudget"
              value={
                typeof formData.categoryBudget ===
                "object"
                  ? JSON.stringify(
                      formData.categoryBudget,
                      null,
                      2
                    )
                  : formData.categoryBudget
              }
              onChange={handleChange}
              placeholder={`{
  "Food":5000,
  "Travel":3000,
  "Shopping":4000
}`}
              className="w-full border rounded-xl px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-blue-500"
            />

            <p className="text-xs text-gray-500 mt-2">
              Enter category-wise budget in JSON
              format.
            </p>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
          >
            {loading
              ? budget
                ? "Updating..."
                : "Creating..."
              : budget
              ? "Update Budget"
              : "Create Budget"}
          </button>

        </form>

      </div>

    </div>
  );
};

export default BudgetModal;
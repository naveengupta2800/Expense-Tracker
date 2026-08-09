// src/components/IncomeModal.jsx

import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import { toast } from "react-hot-toast";

import {
  addIncome,
  updateIncome,
} from "../services/incomeService";

const IncomeModal = ({ income, onClose }) => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    source: "",
    date: "",
    notes: "",
  });

  useEffect(() => {
    if (income) {
      setFormData({
        title: income.title || "",
        amount: income.amount || "",
        source: income.source || "",
        date: income.date
          ? income.date.substring(0, 10)
          : "",
        notes: income.notes || "",
      });
    }
  }, [income]);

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

      let res;

      if (income) {
        res = await updateIncome(
          income._id,
          formData
        );
      } else {
        res = await addIncome(formData);
      }

      if (res.data.success) {
        toast.success(res.data.message);

        onClose();
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl p-8 relative">

        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-xl hover:text-red-500"
        >
          <FaTimes />
        </button>

        <h2 className="text-2xl font-bold mb-6">

          {income
            ? "Update Income"
            : "Add Income"}

        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <input
            type="text"
            name="title"
            placeholder="Income Title"
            required
            value={formData.title}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            required
            value={formData.amount}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
          />

          <select
            name="source"
            required
            value={formData.source}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3"
          >
            <option value="">Select Source</option>

            <option>Salary</option>

            <option>Business</option>

            <option>Freelancing</option>

            <option>Investment</option>

            <option>Gift</option>

            <option>Other</option>

          </select>

          <input
            type="date"
            name="date"
            required
            value={formData.date}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
          />

          <textarea
            rows="4"
            name="notes"
            placeholder="Notes..."
            value={formData.notes}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 resize-none outline-none focus:ring-2 focus:ring-green-500"
          />

          <button
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition"
          >
            {loading
              ? income
                ? "Updating..."
                : "Adding..."
              : income
              ? "Update Income"
              : "Add Income"}
          </button>

        </form>

      </div>

    </div>
  );
};

export default IncomeModal;
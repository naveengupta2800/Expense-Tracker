// src/components/ExpenseModal.jsx

import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import { toast } from "react-hot-toast";

import {
  addExpense,
  updateExpense,
} from "../services/expenseService";

const ExpenseModal = ({ expense, onClose }) => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
    paymentMethod: "",
    date: "",
    notes: "",
    receipt: null,
  });

  useEffect(() => {
    if (expense) {
      setFormData({
        title: expense.title || "",
        amount: expense.amount || "",
        category: expense.category || "",
        paymentMethod: expense.paymentMethod || "",
        date: expense.date
          ? expense.date.substring(0, 10)
          : "",
        notes: expense.notes || "",
        receipt: null,
      });
    }
  }, [expense]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const data = new FormData();

      Object.keys(formData).forEach((key) => {
        if (formData[key] !== null) {
          data.append(key, formData[key]);
        }
      });

      let res;

      if (expense) {
        res = await updateExpense(expense._id, data);
      } else {
        res = await addExpense(data);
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

      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-8 relative">

        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-xl"
        >
          <FaTimes />
        </button>

        <h2 className="text-2xl font-bold mb-6">

          {expense
            ? "Update Expense"
            : "Add Expense"}

        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-2 gap-5"
        >

          <input
            type="text"
            name="title"
            placeholder="Title"
            required
            value={formData.title}
            onChange={handleChange}
            className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            required
            value={formData.amount}
            onChange={handleChange}
            className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            name="category"
            required
            value={formData.category}
            onChange={handleChange}
            className="border rounded-xl px-4 py-3"
          >
            <option value="">Category</option>

            <option>Food</option>

            <option>Shopping</option>

            <option>Travel</option>

            <option>Bills</option>

            <option>Health</option>

            <option>Education</option>

            <option>Entertainment</option>

          </select>

          <select
            name="paymentMethod"
            required
            value={formData.paymentMethod}
            onChange={handleChange}
            className="border rounded-xl px-4 py-3"
          >
            <option value="">
              Payment Method
            </option>

            <option>Cash</option>

            <option>UPI</option>

            <option>Card</option>

            <option>Net Banking</option>

          </select>

          <input
            type="date"
            name="date"
            required
            value={formData.date}
            onChange={handleChange}
            className="border rounded-xl px-4 py-3"
          />

          <input
            type="file"
            name="receipt"
            accept="image/*,.pdf"
            onChange={handleChange}
            className="border rounded-xl px-4 py-3"
          />

          <textarea
            rows="4"
            name="notes"
            placeholder="Notes..."
            value={formData.notes}
            onChange={handleChange}
            className="md:col-span-2 border rounded-xl px-4 py-3 outline-none resize-none"
          />

          <button
            disabled={loading}
            className="md:col-span-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
          >
            {loading
              ? expense
                ? "Updating..."
                : "Adding..."
              : expense
              ? "Update Expense"
              : "Add Expense"}
          </button>

        </form>

      </div>

    </div>
  );
};

export default ExpenseModal;
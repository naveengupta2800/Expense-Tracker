// src/pages/Expenses.jsx

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaWallet,
  FaFilter,
  FaReceipt,
  FaArrowDown,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import Loader from "../components/Loader";
import ExpenseModal from "../components/ExpenseModal";

import {
  getExpenses,
  deleteExpense,
} from "../services/expenseService";

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);

  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("");

  const [paymentMethod, setPaymentMethod] = useState("");

  const [sort, setSort] = useState("latest");

  const [showModal, setShowModal] = useState(false);

  const [selectedExpense, setSelectedExpense] = useState(null);

  useEffect(() => {
    fetchExpenses();
  }, [page, search, category, paymentMethod, sort]);

  const fetchExpenses = async () => {
    try {
      setLoading(true);

      const res = await getExpenses(
        page,
        search,
        category,
        paymentMethod,
        sort
      );

      if (res.data.success) {
        setExpenses(res.data.expenses);
        setTotalPages(res.data.totalPages);
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Unable to fetch expenses"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) {
      return;
    }

    try {
      const res = await deleteExpense(id);

      if (res.data.success) {
        toast.success(res.data.message);
        fetchExpenses();
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Delete Failed"
      );
    }
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleCategory = (e) => {
    setCategory(e.target.value);
    setPage(1);
  };

  const handlePaymentMethod = (e) => {
    setPaymentMethod(e.target.value);
    setPage(1);
  };

  const handleSort = (e) => {
    setSort(e.target.value);
    setPage(1);
  };

  const getCategoryStyle = (category) => {
    switch (category?.toLowerCase()) {
      case "food":
        return "bg-orange-100 text-orange-700";

      case "travel":
        return "bg-blue-100 text-blue-700";

      case "shopping":
        return "bg-purple-100 text-purple-700";

      case "bills":
        return "bg-red-100 text-red-700";

      case "health":
        return "bg-green-100 text-green-700";

      case "education":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getPaymentStyle = (payment) => {
    switch (payment?.toLowerCase()) {
      case "cash":
        return "bg-green-50 text-green-700";

      case "upi":
        return "bg-indigo-50 text-indigo-700";

      case "card":
        return "bg-purple-50 text-purple-700";

      case "net banking":
        return "bg-blue-50 text-blue-700";

      default:
        return "bg-gray-50 text-gray-700";
    }
  };

  const totalExpense = expenses.reduce(
    (total, expense) =>
      total + Number(expense.amount || 0),
    0
  );

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="space-y-7 animate-[fadeIn_0.4s_ease-in-out]">

      {/* ================= HEADER ================= */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

        <div>
          <div className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center shadow-sm">
              <FaReceipt className="text-xl" />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Expenses
              </h1>

              <p className="text-gray-500 text-sm mt-1">
                Track and manage your daily expenses
              </p>
            </div>

          </div>
        </div>

        <button
  onClick={() => {
    setSelectedExpense(null);
    setShowModal(true);
  }}
  className="
    group
    relative
    flex
    items-center
    gap-3
    px-5
    py-3
    rounded-xl
    bg-blue-600
    hover:bg-blue-700
    text-white
    font-medium
    border
    border-blue-500
    shadow-lg
    shadow-blue-200
    hover:shadow-blue-300
    hover:-translate-y-0.5
    active:scale-95
    transition-all
    duration-200
    overflow-hidden
  "
>
  {/* Shine effect */}

  <span
    className="
      absolute
      inset-0
      bg-white/10
      translate-x-[-100%]
      group-hover:translate-x-[100%]
      transition-transform
      duration-700
    "
  />

  {/* Icon */}

  <span
    className="
      relative
      w-8
      h-8
      rounded-lg
      bg-white/20
      flex
      items-center
      justify-center
      border
      border-white/20
    "
  >
    <FaPlus />
  </span>

  {/* Text */}

  <span className="relative">
    Add Expense
  </span>

</button>

      </div>

      {/* ================= SUMMARY CARDS ================= */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

        {/* Total Records */}

        <div
          className="
            bg-white
            rounded-2xl
            p-5
            border
            border-gray-100
            shadow-sm
            hover:shadow-md
            hover:-translate-y-1
            transition-all
            duration-300
          "
        >

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-gray-500">
                Expenses on Page
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mt-1">
                {expenses.length}
              </h2>
            </div>

            <div className="w-11 h-11 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
              <FaReceipt />
            </div>

          </div>

        </div>

        {/* Page Total */}

        <div
          className="
            bg-white
            rounded-2xl
            p-5
            border
            border-gray-100
            shadow-sm
            hover:shadow-md
            hover:-translate-y-1
            transition-all
            duration-300
          "
        >

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-gray-500">
                Total on Page
              </p>

              <h2 className="text-2xl font-bold text-red-600 mt-1">
                ₹{totalExpense.toLocaleString("en-IN")}
              </h2>
            </div>

            <div className="w-11 h-11 rounded-xl bg-red-100 text-red-600 flex items-center justify-center">
              <FaArrowDown />
            </div>

          </div>

        </div>

        {/* Page */}

        <div
          className="
            bg-gradient-to-br
            from-blue-600
            to-indigo-600
            rounded-2xl
            p-5
            text-white
            shadow-lg
            shadow-blue-100
            hover:-translate-y-1
            transition-all
            duration-300
          "
        >

          <div className="flex items-center justify-between">

            <div>
              <p className="text-blue-100 text-sm">
                Current Page
              </p>

              <h2 className="text-2xl font-bold mt-1">
                {page}
                <span className="text-lg text-blue-200">
                  {" "} / {totalPages}
                </span>
              </h2>
            </div>

            <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center">
              <FaWallet />
            </div>

          </div>

        </div>

      </div>

      {/* ================= FILTERS ================= */}

      <div
        className="
          bg-white
          rounded-2xl
          border
          border-gray-100
          shadow-sm
          p-5
        "
      >

        <div className="flex items-center gap-2 mb-5">

          <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
            <FaFilter />
          </div>

          <div>
            <h2 className="font-semibold text-gray-800">
              Filter Expenses
            </h2>

            <p className="text-xs text-gray-400">
              Find exactly what you're looking for
            </p>
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

          {/* Search */}

          <div className="relative group">

            <input
              type="text"
              placeholder="Search expense..."
              value={search}
              onChange={handleSearch}
              className="
                w-full
                border
                border-gray-200
                rounded-xl
                pl-11
                pr-4
                py-3
                text-sm
                outline-none
                bg-gray-50
                focus:bg-white
                focus:border-blue-500
                focus:ring-4
                focus:ring-blue-100
                transition-all
              "
            />

          </div>

          {/* Category */}

          <select
            value={category}
            onChange={handleCategory}
            className="
              border
              border-gray-200
              rounded-xl
              px-4
              py-3
              text-sm
              bg-gray-50
              outline-none
              cursor-pointer
              focus:bg-white
              focus:border-blue-500
              focus:ring-4
              focus:ring-blue-100
              transition-all
            "
          >
            <option value="">
              All Categories
            </option>

            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Bills">Bills</option>
            <option value="Health">Health</option>
            <option value="Education">Education</option>

          </select>

          {/* Payment */}

          <select
            value={paymentMethod}
            onChange={handlePaymentMethod}
            className="
              border
              border-gray-200
              rounded-xl
              px-4
              py-3
              text-sm
              bg-gray-50
              outline-none
              cursor-pointer
              focus:bg-white
              focus:border-blue-500
              focus:ring-4
              focus:ring-blue-100
              transition-all
            "
          >
            <option value="">
              All Payment Methods
            </option>

            <option value="Cash">Cash</option>
            <option value="UPI">UPI</option>
            <option value="Card">Card</option>
            <option value="Net Banking">
              Net Banking
            </option>

          </select>

          {/* Sort */}

          <select
            value={sort}
            onChange={handleSort}
            className="
              border
              border-gray-200
              rounded-xl
              px-4
              py-3
              text-sm
              bg-gray-50
              outline-none
              cursor-pointer
              focus:bg-white
              focus:border-blue-500
              focus:ring-4
              focus:ring-blue-100
              transition-all
            "
          >
            <option value="latest">
              Latest First
            </option>

            <option value="oldest">
              Oldest First
            </option>

            <option value="amount-low">
              Amount: Low → High
            </option>

            <option value="amount-high">
              Amount: High → Low
            </option>

          </select>

        </div>

      </div>

      {/* ================= TABLE ================= */}

      <div
        className="
          bg-white
          rounded-2xl
          border
          border-gray-100
          shadow-sm
          overflow-hidden
        "
      >

        {/* Table Header */}

        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">

          <div>
            <h2 className="font-semibold text-gray-800">
              Expense History
            </h2>

            <p className="text-xs text-gray-400 mt-1">
              Your recent transactions
            </p>
          </div>

          <div className="text-sm text-gray-500">
            {expenses.length} records
          </div>

        </div>

        {/* Responsive Table */}

        <div className="overflow-x-auto">

          <table className="w-full min-w-[850px]">

            <thead className="bg-gray-50">

              <tr>

                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Expense
                </th>

                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Category
                </th>

                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Payment
                </th>

                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Amount
                </th>

                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Date
                </th>

                <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {expenses.length > 0 ? (

                expenses.map((expense) => (

                  <tr
                    key={expense._id}
                    className="
                      border-b
                      border-gray-100
                      hover:bg-blue-50/40
                      transition-all
                      duration-200
                      group
                    "
                  >

                    {/* Expense */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <div
                          className="
                            w-10
                            h-10
                            rounded-xl
                            bg-blue-100
                            text-blue-600
                            flex
                            items-center
                            justify-center
                            group-hover:scale-110
                            transition-transform
                          "
                        >
                          <FaReceipt />
                        </div>

                        <div>

                          <p className="font-semibold text-gray-800">
                            {expense.title}
                          </p>

                          <p className="text-xs text-gray-400 mt-0.5">
                            Expense
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* Category */}

                    <td className="px-5 py-4">

                      <span
                        className={`
                          inline-flex
                          items-center
                          px-3
                          py-1.5
                          rounded-full
                          text-xs
                          font-semibold
                          ${getCategoryStyle(
                            expense.category
                          )}
                        `}
                      >
                        {expense.category}
                      </span>

                    </td>

                    {/* Payment */}

                    <td className="px-5 py-4">

                      <span
                        className={`
                          inline-flex
                          items-center
                          px-3
                          py-1.5
                          rounded-full
                          text-xs
                          font-medium
                          ${getPaymentStyle(
                            expense.paymentMethod
                          )}
                        `}
                      >
                        {expense.paymentMethod}
                      </span>

                    </td>

                    {/* Amount */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-1">

                        <span className="text-red-500 text-sm">
                          −
                        </span>

                        <span className="font-bold text-red-600">
                          ₹
                          {Number(
                            expense.amount
                          ).toLocaleString("en-IN")}
                        </span>

                      </div>

                    </td>

                    {/* Date */}

                    <td className="px-5 py-4">

                      <div className="text-sm text-gray-700 font-medium">
                        {new Date(
                          expense.date
                        ).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </div>

                    </td>

                    {/* Actions */}

                    <td className="px-5 py-4">

                      <div className="flex justify-center gap-2">

                        {/* Edit */}

                        <button
                          onClick={() => {
                            setSelectedExpense(expense);
                            setShowModal(true);
                          }}
                          title="Edit expense"
                          className="
                            w-9
                            h-9
                            rounded-lg
                            bg-blue-50
                            text-blue-600
                            flex
                            items-center
                            justify-center
                            hover:bg-blue-600
                            hover:text-white
                            hover:scale-110
                            active:scale-95
                            transition-all
                          "
                        >
                          <FaEdit />
                        </button>

                        {/* Delete */}

                        <button
                          onClick={() =>
                            handleDelete(expense._id)
                          }
                          title="Delete expense"
                          className="
                            w-9
                            h-9
                            rounded-lg
                            bg-red-50
                            text-red-600
                            flex
                            items-center
                            justify-center
                            hover:bg-red-600
                            hover:text-white
                            hover:scale-110
                            active:scale-95
                            transition-all
                          "
                        >
                          <FaTrash />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="6"
                    className="py-16 text-center"
                  >

                    <div className="flex flex-col items-center">

                      <div className="w-16 h-16 rounded-2xl bg-gray-100 text-gray-400 flex items-center justify-center mb-4">
                        <FaReceipt className="text-2xl" />
                      </div>

                      <h3 className="font-semibold text-gray-700 text-lg">
                        No Expenses Found
                      </h3>

                      <p className="text-sm text-gray-400 mt-1">
                        Try changing your filters or add a new expense.
                      </p>

                      <button
                        onClick={() => {
                          setSelectedExpense(null);
                          setShowModal(true);
                        }}
                        className="
                          mt-5
                          bg-blue-600
                          hover:bg-blue-700
                          text-white
                          px-4
                          py-2
                          rounded-lg
                          text-sm
                          transition
                        "
                      >
                        <span className="flex items-center gap-2">
                          <FaPlus />
                          Add Expense
                        </span>
                      </button>

                    </div>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* ================= PAGINATION ================= */}

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

        <p className="text-sm text-gray-500">
          Page{" "}
          <span className="font-semibold text-gray-700">
            {page}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-700">
            {totalPages}
          </span>
        </p>

        <div className="flex items-center gap-2">

          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="
              flex
              items-center
              gap-2
              px-4
              py-2.5
              rounded-xl
              border
              border-gray-200
              bg-white
              text-gray-700
              text-sm
              font-medium
              hover:bg-blue-50
              hover:text-blue-600
              disabled:opacity-40
              disabled:cursor-not-allowed
              transition
            "
          >
            <FaChevronLeft />
            Previous
          </button>

          <div
            className="
              min-w-10
              h-10
              px-3
              rounded-xl
              bg-blue-600
              text-white
              flex
              items-center
              justify-center
              font-semibold
              shadow-sm
            "
          >
            {page}
          </div>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="
              flex
              items-center
              gap-2
              px-4
              py-2.5
              rounded-xl
              border
              border-gray-200
              bg-white
              text-gray-700
              text-sm
              font-medium
              hover:bg-blue-50
              hover:text-blue-600
              disabled:opacity-40
              disabled:cursor-not-allowed
              transition
            "
          >
            Next
            <FaChevronRight />
          </button>

        </div>

      </div>

      {/* ================= MODAL ================= */}

      {showModal && (
        <ExpenseModal
          expense={selectedExpense}
          onClose={() => {
            setShowModal(false);
            fetchExpenses();
          }}
        />
      )}

    </div>
  );
};

export default Expenses;
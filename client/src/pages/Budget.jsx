// src/pages/Budget.jsx

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

import {
  FaPiggyBank,
  FaWallet,
  FaMoneyBillWave,
  FaTrash,
  FaEdit,
  FaChartPie,
  FaCheckCircle,
  FaExclamationTriangle,
} from "react-icons/fa";

import Loader from "../components/Loader";
import BudgetModal from "../components/BudgetModal";

import {
  getBudget,
  getBudgetStatus,
  deleteBudget,
} from "../services/budgetService";

const Budget = () => {
  const [loading, setLoading] = useState(true);

  const [budget, setBudget] = useState(null);

  const [status, setStatus] = useState(null);

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchBudget();
  }, []);

  const fetchBudget = async () => {
    try {
      setLoading(true);

      const [budgetRes, statusRes] =
        await Promise.all([
          getBudget(),
          getBudgetStatus(),
        ]);

      if (budgetRes.data.success) {
        setBudget(budgetRes.data.budget);
      }

      if (statusRes.data.success) {
        setStatus(statusRes.data);
      }
    } catch (err) {
      if (err.response?.status !== 404) {
        toast.error("Unable to fetch budget");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (
      !window.confirm(
        "Are you sure you want to delete this budget?"
      )
    ) {
      return;
    }

    try {
      const res = await deleteBudget();

      if (res.data.success) {
        toast.success(res.data.message);

        setBudget(null);
        setStatus(null);
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Delete Failed"
      );
    }
  };

  if (loading) {
    return <Loader />;
  }

  /*
   * Calculate progress percentage
   */

  const progressPercentage =
    status && status.monthlyBudget > 0
      ? Math.min(
          (status.totalExpense /
            status.monthlyBudget) *
            100,
          100
        )
      : 0;

  /*
   * Remaining percentage
   */

  const remainingPercentage = Math.max(
    100 - progressPercentage,
    0
  );

  /*
   * Budget exceeded
   */

  const budgetExceeded =
    status?.status === "Budget Exceeded" ||
    status?.remainingBudget <= 0;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-6 lg:p-8">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

        <div className="flex items-center gap-3">

          {/* Budget Icon */}

          <div
            className="
              w-12
              h-12
              rounded-2xl
              bg-blue-100
              text-blue-600
              flex
              items-center
              justify-center
              border
              border-blue-200
              shadow-sm
            "
          >
            <FaPiggyBank className="text-xl" />
          </div>

          <div>

            <h1 className="text-3xl font-bold text-slate-800">
              Budget
            </h1>

            <p className="text-sm text-slate-500 mt-1">
              Manage and track your monthly budget
            </p>

          </div>

        </div>

        {/* =================================================
            UPDATE / SET BUTTON
        ================================================= */}

        <button
          onClick={() => setShowModal(true)}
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
            {budget ? <FaEdit /> : <FaPiggyBank />}
          </span>

          <span className="relative">
            {budget
              ? "Update Budget"
              : "Set Budget"}
          </span>

        </button>

      </div>


      {/* =====================================================
          BUDGET EXISTS
      ====================================================== */}

      {budget && status ? (

        <>

          {/* =================================================
              SUMMARY CARDS
          ================================================= */}

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

            {/* ================= MONTHLY BUDGET ================= */}

            <div
              className="
                bg-white
                border
                border-blue-100
                rounded-2xl
                p-5
                shadow-sm
                hover:shadow-lg
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-slate-500">
                    Monthly Budget
                  </p>

                  <h2 className="text-2xl font-bold text-slate-800 mt-2">
                    ₹
                    {Number(
                      status.monthlyBudget
                    ).toLocaleString("en-IN")}
                  </h2>

                </div>

                <div
                  className="
                    w-11
                    h-11
                    rounded-xl
                    bg-blue-100
                    text-blue-600
                    flex
                    items-center
                    justify-center
                  "
                >
                  <FaPiggyBank />
                </div>

              </div>

              <div className="mt-4">

                <span
                  className="
                    inline-flex
                    px-3
                    py-1
                    rounded-full
                    bg-blue-50
                    text-blue-600
                    text-xs
                    font-semibold
                  "
                >
                  Monthly Limit
                </span>

              </div>

            </div>


            {/* ================= EXPENSE ================= */}

            <div
              className="
                bg-white
                border
                border-red-100
                rounded-2xl
                p-5
                shadow-sm
                hover:shadow-lg
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-slate-500">
                    Total Expense
                  </p>

                  <h2 className="text-2xl font-bold text-red-600 mt-2">
                    ₹
                    {Number(
                      status.totalExpense
                    ).toLocaleString("en-IN")}
                  </h2>

                </div>

                <div
                  className="
                    w-11
                    h-11
                    rounded-xl
                    bg-red-100
                    text-red-600
                    flex
                    items-center
                    justify-center
                  "
                >
                  <FaMoneyBillWave />
                </div>

              </div>

              <div className="mt-4">

                <span
                  className="
                    inline-flex
                    px-3
                    py-1
                    rounded-full
                    bg-red-50
                    text-red-600
                    text-xs
                    font-semibold
                  "
                >
                  Total Spent
                </span>

              </div>

            </div>


            {/* ================= REMAINING ================= */}

            <div
              className={`
                bg-white
                border
                ${
                  budgetExceeded
                    ? "border-red-100"
                    : "border-green-100"
                }
                rounded-2xl
                p-5
                shadow-sm
                hover:shadow-lg
                hover:-translate-y-1
                transition-all
                duration-300
              `}
            >

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-slate-500">
                    Remaining
                  </p>

                  <h2
                    className={`
                      text-2xl
                      font-bold
                      mt-2
                      ${
                        budgetExceeded
                          ? "text-red-600"
                          : "text-green-600"
                      }
                    `}
                  >
                    ₹
                    {Number(
                      status.remainingBudget
                    ).toLocaleString("en-IN")}
                  </h2>

                </div>

                <div
                  className={`
                    w-11
                    h-11
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    ${
                      budgetExceeded
                        ? "bg-red-100 text-red-600"
                        : "bg-green-100 text-green-600"
                    }
                  `}
                >
                  <FaWallet />
                </div>

              </div>

              <div className="mt-4">

                <span
                  className={`
                    inline-flex
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-semibold
                    ${
                      budgetExceeded
                        ? "bg-red-50 text-red-600"
                        : "bg-green-50 text-green-600"
                    }
                  `}
                >
                  {budgetExceeded
                    ? "Budget Exceeded"
                    : "Available"}
                </span>

              </div>

            </div>


            {/* ================= STATUS ================= */}

            <div
              className={`
                rounded-2xl
                p-5
                shadow-sm
                hover:shadow-lg
                hover:-translate-y-1
                transition-all
                duration-300
                ${
                  budgetExceeded
                    ? "bg-red-50 border border-red-100"
                    : "bg-green-50 border border-green-100"
                }
              `}
            >

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-slate-500">
                    Budget Status
                  </p>

                  <h2
                    className={`
                      text-xl
                      font-bold
                      mt-3
                      ${
                        budgetExceeded
                          ? "text-red-600"
                          : "text-green-600"
                      }
                    `}
                  >
                    {status.status}
                  </h2>

                </div>

                <div
                  className={`
                    w-11
                    h-11
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    ${
                      budgetExceeded
                        ? "bg-red-100 text-red-600"
                        : "bg-green-100 text-green-600"
                    }
                  `}
                >
                  {budgetExceeded ? (
                    <FaExclamationTriangle />
                  ) : (
                    <FaCheckCircle />
                  )}
                </div>

              </div>

            </div>

          </div>


          {/* =================================================
              BUDGET PROGRESS
          ================================================= */}

          <div
            className="
              bg-white
              border
              border-slate-200
              rounded-2xl
              shadow-sm
              p-6
              mt-6
            "
          >

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">

              <div>

                <div className="flex items-center gap-2">

                  <div
                    className="
                      w-9
                      h-9
                      rounded-lg
                      bg-blue-100
                      text-blue-600
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <FaChartPie />
                  </div>

                  <h2 className="font-bold text-slate-800">
                    Budget Progress
                  </h2>

                </div>

                <p className="text-xs text-slate-400 mt-2">
                  Track how much of your monthly budget has been used
                </p>

              </div>

              <span
                className={`
                  self-start
                  sm:self-auto
                  px-3
                  py-1.5
                  rounded-full
                  text-xs
                  font-bold
                  ${
                    budgetExceeded
                      ? "bg-red-50 text-red-600"
                      : progressPercentage >= 80
                      ? "bg-amber-50 text-amber-600"
                      : "bg-green-50 text-green-600"
                  }
                `}
              >
                {Math.round(progressPercentage)}% Used
              </span>

            </div>


            {/* Progress Bar */}

            <div className="w-full h-5 rounded-full bg-slate-100 overflow-hidden">

              <div
                className={`
                  h-full
                  rounded-full
                  transition-all
                  duration-700
                  ${
                    budgetExceeded
                      ? "bg-gradient-to-r from-red-500 to-rose-500"
                      : progressPercentage >= 80
                      ? "bg-gradient-to-r from-amber-400 to-orange-500"
                      : "bg-gradient-to-r from-green-500 to-emerald-500"
                  }
                `}
                style={{
                  width: `${progressPercentage}%`,
                }}
              />

            </div>


            {/* Progress details */}

            <div className="grid grid-cols-2 gap-4 mt-5">

              <div>

                <p className="text-xs text-slate-400">
                  Spent
                </p>

                <p className="text-sm font-bold text-red-600 mt-1">
                  ₹
                  {Number(
                    status.totalExpense
                  ).toLocaleString("en-IN")}
                </p>

              </div>

              <div className="text-right">

                <p className="text-xs text-slate-400">
                  Budget
                </p>

                <p className="text-sm font-bold text-blue-600 mt-1">
                  ₹
                  {Number(
                    status.monthlyBudget
                  ).toLocaleString("en-IN")}
                </p>

              </div>

            </div>

          </div>


          {/* =================================================
              BUDGET OVERVIEW
          ================================================= */}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-6">

            {/* Remaining Budget */}

            <div
              className="
                bg-gradient-to-br
                from-blue-600
                to-indigo-700
                rounded-2xl
                p-6
                text-white
                shadow-lg
                shadow-blue-100
              "
            >

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-blue-100">
                    Remaining Budget
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    ₹
                    {Math.max(
                      Number(
                        status.remainingBudget
                      ),
                      0
                    ).toLocaleString("en-IN")}
                  </h2>

                </div>

                <div
                  className="
                    w-12
                    h-12
                    rounded-xl
                    bg-white/15
                    border
                    border-white/20
                    flex
                    items-center
                    justify-center
                  "
                >
                  <FaWallet />
                </div>

              </div>

              <div className="mt-7">

                <div className="flex justify-between text-xs mb-2">

                  <span className="text-blue-100">
                    Remaining
                  </span>

                  <span>
                    {Math.round(
                      remainingPercentage
                    )}%
                  </span>

                </div>

                <div className="h-3 bg-white/20 rounded-full overflow-hidden">

                  <div
                    className="h-full bg-white rounded-full transition-all duration-700"
                    style={{
                      width: `${remainingPercentage}%`,
                    }}
                  />

                </div>

              </div>

            </div>


            {/* Budget Advice */}

            <div
              className={`
                rounded-2xl
                p-6
                border
                ${
                  budgetExceeded
                    ? "bg-red-50 border-red-100"
                    : progressPercentage >= 80
                    ? "bg-amber-50 border-amber-100"
                    : "bg-green-50 border-green-100"
                }
              `}
            >

              <div className="flex items-start gap-4">

                <div
                  className={`
                    w-12
                    h-12
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    flex-shrink-0
                    ${
                      budgetExceeded
                        ? "bg-red-100 text-red-600"
                        : progressPercentage >= 80
                        ? "bg-amber-100 text-amber-600"
                        : "bg-green-100 text-green-600"
                    }
                  `}
                >
                  {budgetExceeded ? (
                    <FaExclamationTriangle />
                  ) : (
                    <FaCheckCircle />
                  )}
                </div>

                <div>

                  <h3
                    className={`
                      font-bold
                      ${
                        budgetExceeded
                          ? "text-red-700"
                          : progressPercentage >= 80
                          ? "text-amber-700"
                          : "text-green-700"
                      }
                    `}
                  >
                    {budgetExceeded
                      ? "Budget Exceeded"
                      : progressPercentage >= 80
                      ? "Budget Almost Reached"
                      : "You're Doing Great!"}
                  </h3>

                  <p className="text-sm text-slate-500 mt-2 leading-relaxed">

                    {budgetExceeded
                      ? "Your expenses have reached or exceeded your monthly budget. Consider reducing unnecessary spending."
                      : progressPercentage >= 80
                      ? "You have used most of your monthly budget. Keep an eye on your upcoming expenses."
                      : "Your spending is currently within your monthly budget. Keep maintaining your spending habits."}

                  </p>

                </div>

              </div>

            </div>

          </div>


          {/* =================================================
              DELETE BUDGET
          ================================================= */}

          <div className="mt-6 flex justify-end">

            <button
              onClick={handleDelete}
              className="
                flex
                items-center
                gap-2
                px-4
                py-2.5
                rounded-xl
                border
                border-red-200
                bg-red-50
                text-red-600
                text-sm
                font-medium
                hover:bg-red-600
                hover:text-white
                hover:border-red-600
                active:scale-95
                transition-all
              "
            >
              <FaTrash />
              Delete Budget
            </button>

          </div>

        </>

      ) : (

        /* =====================================================
           EMPTY STATE
        ====================================================== */

        <div
          className="
            bg-white
            border
            border-slate-200
            rounded-2xl
            shadow-sm
            p-10
            md:p-16
            text-center
          "
        >

          <div
            className="
              w-20
              h-20
              mx-auto
              rounded-2xl
              bg-blue-50
              text-blue-500
              flex
              items-center
              justify-center
              mb-5
              border
              border-blue-100
            "
          >
            <FaPiggyBank className="text-3xl" />
          </div>

          <h2 className="text-2xl font-bold text-slate-800">
            No Budget Found
          </h2>

          <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
            Set a monthly budget to start tracking your
            spending and manage your finances more effectively.
          </p>

          <button
            onClick={() => setShowModal(true)}
            className="
              group
              relative
              mt-6
              inline-flex
              items-center
              gap-3
              px-6
              py-3
              rounded-xl
              bg-blue-600
              hover:bg-blue-700
              text-white
              font-medium
              shadow-lg
              shadow-blue-200
              hover:-translate-y-0.5
              active:scale-95
              transition-all
              overflow-hidden
            "
          >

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
              "
            >
              <FaPiggyBank />
            </span>

            <span className="relative">
              Create Budget
            </span>

          </button>

        </div>

      )}


      {/* =====================================================
          BUDGET MODAL
      ====================================================== */}

      {showModal && (
        <BudgetModal
          budget={budget}
          onClose={() => {
            setShowModal(false);
            fetchBudget();
          }}
        />
      )}

    </div>
  );
};

export default Budget;
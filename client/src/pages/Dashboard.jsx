// src/pages/Dashboard.jsx

import { useEffect, useState } from "react";
import {
  FaWallet,
  FaMoneyBillWave,
  FaPiggyBank,
  FaCalendarAlt,
  FaChartLine,
  FaArrowUp,
  FaArrowDown,
  FaExchangeAlt,
  FaReceipt,
} from "react-icons/fa";

import Loader from "../components/Loader";
import { getDashboardData } from "../services/dashboardService";
import { toast } from "react-hot-toast";

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState({});

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const res = await getDashboardData();

      if (res.data.success) {
        setDashboard(res.data);
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to load dashboard"
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  const totalIncome = Number(dashboard.totalIncome || 0);
  const totalExpense = Number(dashboard.totalExpense || 0);
  const totalBudget = Number(dashboard.totalBudget || 0);
  const totalBalance = Number(dashboard.totalBalance || 0);

  // Budget usage
  const budgetPercentage =
    totalBudget > 0
      ? Math.min(
          (totalExpense / totalBudget) * 100,
          100
        )
      : 0;

  // Income vs expense percentage
  const incomePercentage =
    totalIncome > 0
      ? Math.min(
          (totalExpense / totalIncome) * 100,
          100
        )
      : 0;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-6 lg:p-8">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

        <div>

          <div className="flex items-center gap-3">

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
              <FaWallet className="text-xl" />
            </div>

            <div>

              <h1 className="text-3xl font-bold text-slate-800">
                Overview
              </h1>

              <p className="text-sm text-slate-500 mt-1">
                Here's your complete financial summary.
              </p>

            </div>

          </div>

        </div>

        {/* Header buttons */}

        <div className="flex items-center gap-3">
<button
  className="
    group
    relative
    flex
    items-center
    gap-3
    px-5
    py-3
    rounded-xl
    bg-white
    hover:bg-blue-50
    text-slate-600
    hover:text-blue-600
    font-medium
    border
    border-slate-200
    hover:border-blue-300
    shadow-sm
    hover:shadow-md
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
      bg-blue-500/5
      translate-x-[-100%]
      group-hover:translate-x-[100%]
      transition-transform
      duration-700
    "
  />

  {/* Calendar Icon */}

  <span
    className="
      relative
      w-8
      h-8
      rounded-lg
      bg-blue-50
      text-blue-600
      flex
      items-center
      justify-center
      border
      border-blue-100
      group-hover:bg-blue-100
      transition-all
    "
  >
    <FaCalendarAlt className="text-sm" />
  </span>

  {/* Text */}

  <span className="relative">
    This Month
  </span>

  {/* Arrow */}

<span
  className="
    text-slate-400
    -translate-y-2
    group-hover:text-blue-600
    group-hover:-translate-y-1
    transition-all
  "
>
  ⌄
</span>
</button>

         <button
  onClick={fetchDashboard}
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

  {/* Icon Box */}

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
      text-lg
    "
  >
    ↻
  </span>

  {/* Button Text */}

  <span className="relative">
    Refresh
  </span>
</button>
        </div>

      </div>


      {/* =====================================================
          TOP SECTION
      ====================================================== */}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-5">

        {/* =================================================
            FOUR CARDS
        ================================================= */}

        <div className="xl:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">

          {/* ================= INCOME ================= */}

          <div
            className="
              bg-white
              border
              border-green-100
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

              <p className="text-sm font-medium text-slate-500">
                Total Income
              </p>

              <div
                className="
                  w-11
                  h-11
                  rounded-xl
                  bg-green-100
                  text-green-600
                  flex
                  items-center
                  justify-center
                "
              >
                <FaMoneyBillWave />
              </div>

            </div>

            <h2 className="text-3xl mt-5 font-bold text-slate-800">
              ₹{totalIncome.toLocaleString("en-IN")}
            </h2>

            <div className="flex items-center gap-2 mt-4">

              <span
                className="
                  text-xs
                  px-3
                  py-1.5
                  rounded-full
                  bg-green-50
                  text-green-600
                  font-medium
                "
              >
                <FaArrowUp className="inline mr-1 text-[9px]" />
                Income
              </span>

              <span className="text-xs text-slate-400">
                Total received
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

              <p className="text-sm font-medium text-slate-500">
                Total Spending
              </p>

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
                <FaChartLine />
              </div>

            </div>

            <h2 className="text-3xl mt-5 font-bold text-slate-800">
              ₹{totalExpense.toLocaleString("en-IN")}
            </h2>

            <div className="flex items-center gap-2 mt-4">

              <span
                className="
                  text-xs
                  px-3
                  py-1.5
                  rounded-full
                  bg-red-50
                  text-red-600
                  font-medium
                "
              >
                <FaArrowDown className="inline mr-1 text-[9px]" />
                Expense
              </span>

              <span className="text-xs text-slate-400">
                Total spent
              </span>

            </div>

          </div>


          {/* ================= BALANCE ================= */}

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

              <p className="text-sm font-medium text-slate-500">
                Total Balance
              </p>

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
                <FaWallet />
              </div>

            </div>

            <h2 className="text-3xl mt-5 font-bold text-slate-800">
              ₹{totalBalance.toLocaleString("en-IN")}
            </h2>

            <div className="flex items-center gap-2 mt-4">

              <span
                className="
                  text-xs
                  px-3
                  py-1.5
                  rounded-full
                  bg-blue-50
                  text-blue-600
                  font-medium
                "
              >
                Available
              </span>

              <span className="text-xs text-slate-400">
                Current balance
              </span>

            </div>

          </div>


          {/* ================= BUDGET ================= */}

          <div
            className="
              bg-white
              border
              border-amber-100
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

              <p className="text-sm font-medium text-slate-500">
                Total Budget
              </p>

              <div
                className="
                  w-11
                  h-11
                  rounded-xl
                  bg-amber-100
                  text-amber-600
                  flex
                  items-center
                  justify-center
                "
              >
                <FaPiggyBank />
              </div>

            </div>

            <h2 className="text-3xl mt-5 font-bold text-slate-800">
              ₹{totalBudget.toLocaleString("en-IN")}
            </h2>

            <div className="flex items-center gap-2 mt-4">

              <span
                className="
                  text-xs
                  px-3
                  py-1.5
                  rounded-full
                  bg-amber-50
                  text-amber-600
                  font-medium
                "
              >
                Budget
              </span>

              <span className="text-xs text-slate-400">
                Spending limit
              </span>

            </div>

          </div>

        </div>


        {/* =================================================
            BALANCE PANEL
        ================================================= */}

        <div
          className="
            bg-gradient-to-br
            from-blue-600
            via-blue-700
            to-indigo-700
            rounded-2xl
            p-6
            text-white
            shadow-xl
            shadow-blue-100
          "
        >

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-blue-100">
                Available Balance
              </p>

              <h2 className="text-4xl font-bold mt-3">
                ₹{totalBalance.toLocaleString("en-IN")}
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


          {/* Income */}

          <div className="mt-8">

            <div className="flex justify-between text-xs mb-2">

              <span className="text-blue-100">
                Income
              </span>

              <span className="font-medium">
                ₹{totalIncome.toLocaleString("en-IN")}
              </span>

            </div>

            <div className="h-2 bg-white/20 rounded-full overflow-hidden">

              <div
                className="
                  h-full
                  bg-green-400
                  rounded-full
                  transition-all
                  duration-700
                "
                style={{
                  width:
                    totalIncome > 0
                      ? `${Math.min(
                          (totalBalance / totalIncome) * 100,
                          100
                        )}%`
                      : "0%",
                }}
              />

            </div>

          </div>


          {/* Expenses */}

          <div className="mt-6">

            <div className="flex justify-between text-xs mb-2">

              <span className="text-blue-100">
                Expenses
              </span>

              <span className="font-medium">
                ₹{totalExpense.toLocaleString("en-IN")}
              </span>

            </div>

            <div className="h-2 bg-white/20 rounded-full overflow-hidden">

              <div
                className="
                  h-full
                  bg-red-400
                  rounded-full
                  transition-all
                  duration-700
                "
                style={{
                  width:
                    totalIncome > 0
                      ? `${incomePercentage}%`
                      : "0%",
                }}
              />

            </div>

          </div>


          {/* Buttons */}

          <div className="grid grid-cols-2 gap-3 mt-8">

            <button
              className="
                py-2.5
                rounded-xl
                bg-white/15
                border
                border-white/20
                text-white
                text-sm
                font-medium
                hover:bg-white/25
                transition
              "
            >
              <FaExchangeAlt className="inline mr-2" />
              Transfer
            </button>

            <button
              className="
                py-2.5
                rounded-xl
                bg-white
                text-blue-700
                text-sm
                font-medium
                hover:bg-blue-50
                transition
              "
            >
              Request
            </button>

          </div>

        </div>

      </div>


      {/* =====================================================
          BOTTOM SECTION
      ====================================================== */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">


        {/* =================================================
            BUDGET USAGE
        ================================================= */}

        <div
          className="
            bg-white
            border
            border-slate-200
            rounded-2xl
            p-6
            shadow-sm
            hover:shadow-md
            transition
          "
        >

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-slate-500">
                Budget Usage
              </p>

              <h2 className="text-3xl mt-2 font-bold text-slate-800">
                ₹{totalExpense.toLocaleString("en-IN")}
              </h2>

            </div>

            <span
              className="
                text-xs
                px-3
                py-1.5
                rounded-full
                bg-amber-50
                text-amber-600
                font-semibold
              "
            >
              {Math.round(budgetPercentage)}% used
            </span>

          </div>


          {/* Progress */}

          <div className="mt-8">

            <div className="h-4 rounded-full bg-slate-100 overflow-hidden">

              <div
                className="
                  h-full
                  rounded-full
                  bg-gradient-to-r
                  from-amber-400
                  to-orange-500
                  transition-all
                  duration-700
                "
                style={{
                  width: `${budgetPercentage}%`,
                }}
              />

            </div>

            <div className="flex justify-between mt-3 text-xs">

              <span className="text-slate-400">
                ₹0
              </span>

              <span className="text-slate-500">
                Budget ₹
                {totalBudget.toLocaleString("en-IN")}
              </span>

            </div>

          </div>


          {/* Remaining */}

          <div
            className="
              mt-8
              p-4
              rounded-xl
              bg-slate-50
              border
              border-slate-100
            "
          >

            <div className="flex justify-between">

              <span className="text-sm text-slate-500">
                Remaining Budget
              </span>

              <span className="text-sm font-bold text-slate-800">
                ₹
                {Math.max(
                  totalBudget - totalExpense,
                  0
                ).toLocaleString("en-IN")}
              </span>

            </div>

          </div>

        </div>


        {/* =================================================
            RECENT TRANSACTIONS
        ================================================= */}

        <div
          className="
            bg-white
            border
            border-slate-200
            rounded-2xl
            p-6
            shadow-sm
            hover:shadow-md
            transition
          "
        >

          <div className="flex items-center justify-between mb-5">

            <div>

              <p className="text-sm text-slate-500">
                Activity
              </p>

              <h2 className="text-xl font-bold text-slate-800 mt-1">
                Recent Transactions
              </h2>

            </div>

            <span
              className="
                text-xs
                px-3
                py-1.5
                rounded-full
                bg-slate-100
                text-slate-500
              "
            >
              Latest
            </span>

          </div>


          {dashboard.recentTransactions?.length > 0 ? (

            <div className="space-y-3">

              {dashboard.recentTransactions.map((item) => (

                <div
                  key={item._id}
                  className="
                    flex
                    items-center
                    justify-between
                    p-3
                    rounded-xl
                    bg-slate-50
                    border
                    border-slate-100
                    hover:bg-slate-100
                    hover:shadow-sm
                    transition-all
                  "
                >

                  <div className="flex items-center gap-3">

                    <div
                      className={`
                        w-10
                        h-10
                        rounded-xl
                        flex
                        items-center
                        justify-center
                        ${
                          item.type === "income"
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-600"
                        }
                      `}
                    >
                      {item.type === "income" ? (
                        <FaArrowUp />
                      ) : (
                        <FaArrowDown />
                      )}
                    </div>

                    <div>

                      <h3 className="text-sm font-semibold text-slate-700">
                        {item.title}
                      </h3>

                      <p className="text-xs text-slate-400 mt-1">
                        {item.category}
                      </p>

                    </div>

                  </div>

                  <span
                    className={`
                      text-sm
                      font-bold
                      ${
                        item.type === "income"
                          ? "text-green-600"
                          : "text-red-600"
                      }
                    `}
                  >
                    {item.type === "income" ? "+" : "-"}₹
                    {Number(
                      item.amount
                    ).toLocaleString("en-IN")}
                  </span>

                </div>

              ))}

            </div>

          ) : (

            <div
              className="
                h-40
                flex
                flex-col
                items-center
                justify-center
                text-center
              "
            >

              <div
                className="
                  w-12
                  h-12
                  rounded-xl
                  bg-slate-100
                  text-slate-400
                  flex
                  items-center
                  justify-center
                  mb-3
                "
              >
                <FaReceipt />
              </div>

              <p className="text-slate-500 text-sm">
                No Transactions Found
              </p>

            </div>

          )}

        </div>

      </div>

    </div>
  );
};

export default Dashboard;
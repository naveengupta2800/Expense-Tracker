// src/pages/Reports.jsx

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

import {
  FaCalendarAlt,
  FaFileInvoiceDollar,
  FaWallet,
  FaMoneyBillWave,
  FaArrowUp,
  FaArrowDown,
  FaChartLine,
  FaFilter,
} from "react-icons/fa";

import Loader from "../components/Loader";

import {
  getMonthlyReport,
  getYearlyReport,
  getExpenseSummary,
  getIncomeSummary,
} from "../services/reportService";

const Reports = () => {
  const today = new Date();

  const [loading, setLoading] = useState(true);

  const [month, setMonth] = useState(
    today.getMonth() + 1
  );

  const [year, setYear] = useState(
    today.getFullYear()
  );

  const [monthly, setMonthly] = useState(null);
  const [yearly, setYearly] = useState(null);

  const [expenseSummary, setExpenseSummary] =
    useState(null);

  const [incomeSummary, setIncomeSummary] =
    useState(null);

  useEffect(() => {
    loadReports();
  }, [month, year]);

  const loadReports = async () => {
    try {
      setLoading(true);

      const [
        monthlyRes,
        yearlyRes,
        expenseRes,
        incomeRes,
      ] = await Promise.all([
        getMonthlyReport(month, year),
        getYearlyReport(year),
        getExpenseSummary(),
        getIncomeSummary(),
      ]);

      setMonthly(monthlyRes.data);
      setYearly(yearlyRes.data);
      setExpenseSummary(expenseRes.data);
      setIncomeSummary(incomeRes.data);
    } catch (err) {
      toast.error("Unable to Load Reports");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  const totalIncome = Number(
    incomeSummary?.totalIncome || 0
  );

  const totalExpense = Number(
    expenseSummary?.totalExpense || 0
  );

  const monthlyIncome = Number(
    monthly?.totalIncome || 0
  );

  const monthlyExpense = Number(
    monthly?.totalExpense || 0
  );

  const monthlyBalance = Number(
    monthly?.balance || 0
  );

  const yearlyIncome = Number(
    yearly?.totalIncome || 0
  );

  const yearlyExpense = Number(
    yearly?.totalExpense || 0
  );

  const yearlyBalance = Number(
    yearly?.balance || 0
  );

  const expensePercentage =
    monthlyIncome > 0
      ? Math.min(
          (monthlyExpense / monthlyIncome) * 100,
          100
        )
      : 0;

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-6 lg:p-8">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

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
            <FaChartLine className="text-xl" />
          </div>

          <div>

            <h1 className="text-3xl font-bold text-slate-800">
              Reports
            </h1>

            <p className="text-sm text-slate-500 mt-1">
              Analyze your financial performance
            </p>

          </div>

        </div>

        {/* =================================================
            FILTER
        ================================================= */}

        <div
          className="
            bg-white
            border
            border-slate-200
            rounded-2xl
            p-3
            shadow-sm
            flex
            flex-col
            sm:flex-row
            gap-3
          "
        >

          <div className="flex items-center gap-2 px-2">

            <FaFilter className="text-blue-500 text-sm" />

            <span className="text-sm font-medium text-slate-600">
              Period
            </span>

          </div>

          {/* Month */}

          <select
            value={month}
            onChange={(e) =>
              setMonth(Number(e.target.value))
            }
            className="
              border
              border-slate-200
              rounded-xl
              px-4
              py-2.5
              text-sm
              bg-slate-50
              text-slate-700
              outline-none
              cursor-pointer
              focus:bg-white
              focus:border-blue-500
              focus:ring-4
              focus:ring-blue-100
              transition-all
            "
          >

            {months.map((monthName, index) => (
              <option
                key={index + 1}
                value={index + 1}
              >
                {monthName}
              </option>
            ))}

          </select>

          {/* Year */}

          <input
            type="number"
            value={year}
            onChange={(e) =>
              setYear(Number(e.target.value))
            }
            className="
              border
              border-slate-200
              rounded-xl
              px-4
              py-2.5
              text-sm
              bg-slate-50
              text-slate-700
              outline-none
              w-full
              sm:w-28
              focus:bg-white
              focus:border-blue-500
              focus:ring-4
              focus:ring-blue-100
              transition-all
            "
          />

        </div>

      </div>


      {/* =====================================================
          SUMMARY CARDS
      ====================================================== */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">

        {/* Total Income */}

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

            <div>

              <p className="text-sm text-slate-500">
                Total Income
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mt-2">
                ₹{totalIncome.toLocaleString("en-IN")}
              </h2>

            </div>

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
              <FaWallet />
            </div>

          </div>

          <div className="mt-4">

            <span
              className="
                inline-flex
                items-center
                gap-1
                px-3
                py-1.5
                rounded-full
                bg-green-50
                text-green-600
                text-xs
                font-semibold
              "
            >
              <FaArrowUp className="text-[9px]" />
              Income
            </span>

          </div>

        </div>


        {/* Total Expense */}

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

              <h2 className="text-2xl font-bold text-slate-800 mt-2">
                ₹{totalExpense.toLocaleString("en-IN")}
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
                items-center
                gap-1
                px-3
                py-1.5
                rounded-full
                bg-red-50
                text-red-600
                text-xs
                font-semibold
              "
            >
              <FaArrowDown className="text-[9px]" />
              Expense
            </span>

          </div>

        </div>


        {/* Monthly Balance */}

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
                Monthly Balance
              </p>

              <h2
                className={`
                  text-2xl
                  font-bold
                  mt-2
                  ${
                    monthlyBalance >= 0
                      ? "text-blue-600"
                      : "text-red-600"
                  }
                `}
              >
                ₹{monthlyBalance.toLocaleString("en-IN")}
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
              <FaCalendarAlt />
            </div>

          </div>

          <div className="mt-4">

            <span
              className="
                inline-flex
                px-3
                py-1.5
                rounded-full
                bg-blue-50
                text-blue-600
                text-xs
                font-semibold
              "
            >
              {months[month - 1]}
            </span>

          </div>

        </div>


        {/* Yearly Balance */}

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

            <div>

              <p className="text-sm text-slate-500">
                Yearly Balance
              </p>

              <h2
                className={`
                  text-2xl
                  font-bold
                  mt-2
                  ${
                    yearlyBalance >= 0
                      ? "text-amber-600"
                      : "text-red-600"
                  }
                `}
              >
                ₹{yearlyBalance.toLocaleString("en-IN")}
              </h2>

            </div>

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
              <FaFileInvoiceDollar />
            </div>

          </div>

          <div className="mt-4">

            <span
              className="
                inline-flex
                px-3
                py-1.5
                rounded-full
                bg-amber-50
                text-amber-600
                text-xs
                font-semibold
              "
            >
              {year}
            </span>

          </div>

        </div>

      </div>


      {/* =====================================================
          MONTHLY REPORT
      ====================================================== */}

      <div
        className="
          bg-white
          border
          border-slate-200
          rounded-2xl
          shadow-sm
          p-6
          mb-6
        "
      >

        <div className="flex items-center justify-between mb-6">

          <div>

            <h2 className="text-xl font-bold text-slate-800">
              Monthly Report
            </h2>

            <p className="text-sm text-slate-400 mt-1">
              Financial summary for {months[month - 1]} {year}
            </p>

          </div>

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
            "
          >
            <FaCalendarAlt />
          </div>

        </div>


        <div className="grid md:grid-cols-3 gap-5">

          {/* Income */}

          <div
            className="
              p-5
              rounded-xl
              bg-green-50
              border
              border-green-100
              hover:shadow-sm
              transition
            "
          >

            <div className="flex items-center gap-3">

              <div
                className="
                  w-10
                  h-10
                  rounded-lg
                  bg-green-100
                  text-green-600
                  flex
                  items-center
                  justify-center
                "
              >
                <FaArrowUp />
              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Income
                </p>

                <h3 className="text-2xl font-bold text-green-600 mt-1">
                  ₹{monthlyIncome.toLocaleString("en-IN")}
                </h3>

              </div>

            </div>

          </div>


          {/* Expense */}

          <div
            className="
              p-5
              rounded-xl
              bg-red-50
              border
              border-red-100
              hover:shadow-sm
              transition
            "
          >

            <div className="flex items-center gap-3">

              <div
                className="
                  w-10
                  h-10
                  rounded-lg
                  bg-red-100
                  text-red-600
                  flex
                  items-center
                  justify-center
                "
              >
                <FaArrowDown />
              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Expense
                </p>

                <h3 className="text-2xl font-bold text-red-600 mt-1">
                  ₹{monthlyExpense.toLocaleString("en-IN")}
                </h3>

              </div>

            </div>

          </div>


          {/* Balance */}

          <div
            className="
              p-5
              rounded-xl
              bg-blue-50
              border
              border-blue-100
              hover:shadow-sm
              transition
            "
          >

            <div className="flex items-center gap-3">

              <div
                className="
                  w-10
                  h-10
                  rounded-lg
                  bg-blue-100
                  text-blue-600
                  flex
                  items-center
                  justify-center
                "
              >
                <FaWallet />
              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Balance
                </p>

                <h3
                  className={`
                    text-2xl
                    font-bold
                    mt-1
                    ${
                      monthlyBalance >= 0
                        ? "text-blue-600"
                        : "text-red-600"
                    }
                  `}
                >
                  ₹{monthlyBalance.toLocaleString("en-IN")}
                </h3>

              </div>

            </div>

          </div>

        </div>


        {/* Monthly spending progress */}

        <div className="mt-7">

          <div className="flex justify-between items-center mb-2">

            <span className="text-sm font-medium text-slate-600">
              Expense vs Income
            </span>

            <span className="text-sm font-semibold text-slate-700">
              {Math.round(expensePercentage)}%
            </span>

          </div>

          <div className="h-3 bg-slate-100 rounded-full overflow-hidden">

            <div
              className="
                h-full
                rounded-full
                bg-gradient-to-r
                from-red-400
                to-red-600
                transition-all
                duration-700
              "
              style={{
                width: `${expensePercentage}%`,
              }}
            />

          </div>

        </div>

      </div>


      {/* =====================================================
          YEARLY REPORT
      ====================================================== */}

      <div
        className="
          bg-white
          border
          border-slate-200
          rounded-2xl
          shadow-sm
          p-6
          mb-6
        "
      >

        <div className="flex items-center justify-between mb-6">

          <div>

            <h2 className="text-xl font-bold text-slate-800">
              Yearly Report
            </h2>

            <p className="text-sm text-slate-400 mt-1">
              Financial summary for {year}
            </p>

          </div>

          <div
            className="
              w-10
              h-10
              rounded-xl
              bg-amber-100
              text-amber-600
              flex
              items-center
              justify-center
            "
          >
            <FaFileInvoiceDollar />
          </div>

        </div>


        <div className="grid md:grid-cols-3 gap-5">

          {/* Yearly Income */}

          <div
            className="
              p-5
              rounded-xl
              bg-green-50
              border
              border-green-100
            "
          >

            <p className="text-sm text-slate-500">
              Income
            </p>

            <h2 className="text-2xl font-bold text-green-600 mt-2">
              ₹{yearlyIncome.toLocaleString("en-IN")}
            </h2>

            <p className="text-xs text-slate-400 mt-2">
              Total income this year
            </p>

          </div>


          {/* Yearly Expense */}

          <div
            className="
              p-5
              rounded-xl
              bg-red-50
              border
              border-red-100
            "
          >

            <p className="text-sm text-slate-500">
              Expense
            </p>

            <h2 className="text-2xl font-bold text-red-600 mt-2">
              ₹{yearlyExpense.toLocaleString("en-IN")}
            </h2>

            <p className="text-xs text-slate-400 mt-2">
              Total expenses this year
            </p>

          </div>


          {/* Yearly Balance */}

          <div
            className="
              p-5
              rounded-xl
              bg-blue-50
              border
              border-blue-100
            "
          >

            <p className="text-sm text-slate-500">
              Balance
            </p>

            <h2
              className={`
                text-2xl
                font-bold
                mt-2
                ${
                  yearlyBalance >= 0
                    ? "text-blue-600"
                    : "text-red-600"
                }
              `}
            >
              ₹{yearlyBalance.toLocaleString("en-IN")}
            </h2>

            <p className="text-xs text-slate-400 mt-2">
              Remaining balance this year
            </p>

          </div>

        </div>

      </div>


      {/* =====================================================
          YEARLY OVERVIEW
      ====================================================== */}

      <div
        className="
          bg-gradient-to-br
          from-blue-600
          via-blue-700
          to-indigo-700
          rounded-2xl
          p-6
          text-white
          shadow-lg
          shadow-blue-100
        "
      >

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

          <div>

            <p className="text-blue-100 text-sm">
              Financial Overview
            </p>

            <h2 className="text-2xl font-bold mt-1">
              {year} Performance
            </h2>

            <p className="text-blue-100 text-sm mt-2">
              Your yearly balance after total expenses.
            </p>

          </div>

          <div className="text-left md:text-right">

            <p className="text-blue-100 text-sm">
              Yearly Balance
            </p>

            <h2 className="text-3xl font-bold mt-1">
              ₹{yearlyBalance.toLocaleString("en-IN")}
            </h2>

          </div>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-7">

          <div className="rounded-xl bg-white/10 border border-white/10 p-4">

            <p className="text-blue-100 text-xs">
              Income
            </p>

            <p className="font-bold mt-1">
              ₹{yearlyIncome.toLocaleString("en-IN")}
            </p>

          </div>

          <div className="rounded-xl bg-white/10 border border-white/10 p-4">

            <p className="text-blue-100 text-xs">
              Expense
            </p>

            <p className="font-bold mt-1">
              ₹{yearlyExpense.toLocaleString("en-IN")}
            </p>

          </div>

          <div className="rounded-xl bg-white/10 border border-white/10 p-4">

            <p className="text-blue-100 text-xs">
              Balance
            </p>

            <p className="font-bold mt-1">
              ₹{yearlyBalance.toLocaleString("en-IN")}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Reports;
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

import Loader from "../components/Loader";

import {
  getExpenseCategory,
  getIncomeSource,
  getMonthlyExpense,
  getMonthlyIncome,
  getTopExpenses,
} from "../services/analyticsService";

const COLORS = [
  "#2563EB",
  "#22C55E",
  "#EF4444",
  "#F59E0B",
  "#8B5CF6",
  "#06B6D4",
];

const Analytics = () => {
  const [loading, setLoading] = useState(true);

  const [expenseCategory, setExpenseCategory] = useState([]);

  const [incomeSource, setIncomeSource] = useState([]);

  const [monthlyExpense, setMonthlyExpense] = useState([]);

  const [monthlyIncome, setMonthlyIncome] = useState([]);

  const [topExpenses, setTopExpenses] = useState([]);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);

      const [
        expenseRes,
        incomeRes,
        monthlyExpenseRes,
        monthlyIncomeRes,
        topExpenseRes,
      ] = await Promise.all([
        getExpenseCategory(),
        getIncomeSource(),
        getMonthlyExpense(),
        getMonthlyIncome(),
        getTopExpenses(),
      ]);

      setExpenseCategory(expenseRes.data.data);

      setIncomeSource(incomeRes.data.data);

      setMonthlyExpense(monthlyExpenseRes.data.data);

      setMonthlyIncome(monthlyIncomeRes.data.data);

      setTopExpenses(topExpenseRes.data.expenses);

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
          "Analytics Failed"
      );

    } finally {

      setLoading(false);

    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-8">

      <div>

        <h1 className="text-3xl font-bold">
          Analytics
        </h1>

        <p className="text-gray-500">
          Visualize your financial data
        </p>

      </div>

      {/* Charts */}

      <div className="grid lg:grid-cols-2 gap-6">

        {/* Expense Category */}

        <div className="bg-white rounded-2xl shadow p-6">

          <h2 className="font-semibold mb-5">

            Expense By Category

          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <PieChart>

              <Pie
                data={expenseCategory}
                dataKey="total"
                nameKey="category"
                outerRadius={110}
                label
              >

                {expenseCategory.map(
                  (_, index) => (
                    <Cell
                      key={index}
                      fill={
                        COLORS[
                          index % COLORS.length
                        ]
                      }
                    />
                  )
                )}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

        {/* Income Source */}

        <div className="bg-white rounded-2xl shadow p-6">

          <h2 className="font-semibold mb-5">

            Income By Source

          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <PieChart>

              <Pie
                data={incomeSource}
                dataKey="total"
                nameKey="source"
                outerRadius={110}
                label
              >

                {incomeSource.map(
                  (_, index) => (
                    <Cell
                      key={index}
                      fill={
                        COLORS[
                          index % COLORS.length
                        ]
                      }
                    />
                  )
                )}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* Monthly Expense */}

      <div className="bg-white rounded-2xl shadow p-6">

        <h2 className="font-semibold mb-5">

          Monthly Expense

        </h2>

        <ResponsiveContainer
          width="100%"
          height={350}
        >

          <BarChart data={monthlyExpense}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="total"
              fill="#2563EB"
            />

          </BarChart>

        </ResponsiveContainer>

      </div>
            {/* Monthly Income */}

      <div className="bg-white rounded-2xl shadow p-6">

        <h2 className="font-semibold mb-5">
          Monthly Income
        </h2>

        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <BarChart data={monthlyIncome}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="total"
              fill="#22C55E"
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

      {/* Top Expenses */}

      <div className="bg-white rounded-2xl shadow p-6">

        <h2 className="text-xl font-semibold mb-5">
          Top 5 Expenses
        </h2>

        {topExpenses.length > 0 ? (

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b bg-slate-100">

                  <th className="text-left p-4">
                    Title
                  </th>

                  <th className="text-left">
                    Category
                  </th>

                  <th className="text-left">
                    Amount
                  </th>

                  <th className="text-left">
                    Date
                  </th>

                </tr>

              </thead>

              <tbody>

                {topExpenses.map((expense) => (

                  <tr
                    key={expense._id}
                    className="border-b hover:bg-slate-50"
                  >

                    <td className="p-4 font-medium">
                      {expense.title}
                    </td>

                    <td>
                      {expense.category}
                    </td>

                    <td className="text-red-600 font-semibold">
                      ₹{expense.amount}
                    </td>

                    <td>
                      {new Date(
                        expense.date
                      ).toLocaleDateString()}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        ) : (

          <div className="text-center py-10">

            <p className="text-gray-500">
              No Expense Data Found
            </p>

          </div>

        )}

      </div>

      {/* Summary Cards */}

      <div className="grid lg:grid-cols-3 gap-6">

        <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-6 text-white">

          <h3 className="text-lg">
            Categories
          </h3>

          <h1 className="text-4xl font-bold mt-3">
            {expenseCategory.length}
          </h1>

        </div>

        <div className="bg-gradient-to-r from-green-600 to-green-500 rounded-2xl p-6 text-white">

          <h3 className="text-lg">
            Income Sources
          </h3>

          <h1 className="text-4xl font-bold mt-3">
            {incomeSource.length}
          </h1>

        </div>

        <div className="bg-gradient-to-br from-red-600 via-red-500 to-orange-500 rounded-3xl shadow-xl p-6 text-white hover:scale-105 transition-all duration-300">

          <h3 className="text-lg">
            Highest Expense
          </h3>

          <h1 className="text-2xl font-bold mt-3">
            {topExpenses.length > 0
              ? `₹${topExpenses[0].amount}`
              : "₹0"}
          </h1>

        </div>

      </div>

    </div>
  );
};

export default Analytics;
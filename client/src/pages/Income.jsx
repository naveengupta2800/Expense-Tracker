import { useEffect, useState } from "react";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaWallet,
  FaReceipt,
  FaArrowUp,
  FaFilter,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import { toast } from "react-hot-toast";

import Loader from "../components/Loader";
import IncomeModal from "../components/IncomeModal";

import {
  getIncomes,
  deleteIncome,
} from "../services/incomeService";

const Income = () => {
  const [loading, setLoading] = useState(true);
  const [incomes, setIncomes] = useState([]);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState("");
  const [source, setSource] = useState("");
  const [sort, setSort] = useState("latest");

  const [showModal, setShowModal] = useState(false);
  const [selectedIncome, setSelectedIncome] = useState(null);

  useEffect(() => {
    fetchIncome();
  }, [page, search, source, sort]);

  const fetchIncome = async () => {
    try {
      setLoading(true);

      const res = await getIncomes(
        page,
        search,
        source,
        sort
      );

      if (res.data.success) {
        setIncomes(res.data.incomes);
        setTotalPages(res.data.totalPages);
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Unable to fetch income"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this income?"
      )
    ) {
      return;
    }

    try {
      const res = await deleteIncome(id);

      if (res.data.success) {
        toast.success(res.data.message);
        fetchIncome();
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

  const handleSource = (e) => {
    setSource(e.target.value);
    setPage(1);
  };

  const handleSort = (e) => {
    setSort(e.target.value);
    setPage(1);
  };

  const getSourceStyle = (source) => {
    switch (source?.toLowerCase()) {
      case "salary":
        return "bg-green-100 text-green-700";

      case "business":
        return "bg-blue-100 text-blue-700";

      case "freelancing":
        return "bg-purple-100 text-purple-700";

      case "investment":
        return "bg-yellow-100 text-yellow-700";

      case "gift":
        return "bg-pink-100 text-pink-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const totalIncome = incomes.reduce(
    (total, income) =>
      total + Number(income.amount || 0),
    0
  );

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="space-y-7 animate-[fadeIn_0.4s_ease-in-out]">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

        <div className="flex items-center gap-3">

          {/* Icon */}

          <div
            className="
              w-12
              h-12
              rounded-2xl
              bg-green-100
              text-green-600
              flex
              items-center
              justify-center
              shadow-sm
              border
              border-green-200
            "
          >
            <FaWallet className="text-xl" />
          </div>

          <div>

            <h1 className="text-3xl font-bold text-gray-800">
              Income
            </h1>

            <p className="text-gray-500 text-sm mt-1">
              Track and manage your income
            </p>

          </div>

        </div>

        {/* =================================================
            ADD INCOME BUTTON
        ================================================= */}

        <button
          onClick={() => {
            setSelectedIncome(null);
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
            bg-green-600
            hover:bg-green-700
            text-white
            font-medium
            border
            border-green-500
            shadow-lg
            shadow-green-200
            hover:shadow-green-300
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
            <FaPlus />
          </span>

          <span className="relative">
            Add Income
          </span>

        </button>

      </div>

      {/* =====================================================
          SUMMARY CARDS
      ====================================================== */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

        {/* Income Records */}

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
                Income Records
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mt-1">
                {incomes.length}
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
              <FaReceipt />
            </div>

          </div>

        </div>

        {/* Total Income */}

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
                Total Income
              </p>

              <h2 className="text-2xl font-bold text-green-600 mt-1">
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
              <FaArrowUp />
            </div>

          </div>

        </div>

        {/* Current Page */}

        <div
          className="
            bg-gradient-to-br
            from-green-600
            to-emerald-600
            rounded-2xl
            p-5
            text-white
            shadow-lg
            shadow-green-100
            hover:-translate-y-1
            transition-all
            duration-300
          "
        >

          <div className="flex items-center justify-between">

            <div>

              <p className="text-green-100 text-sm">
                Current Page
              </p>

              <h2 className="text-2xl font-bold mt-1">

                {page}

                <span className="text-lg text-green-200">
                  {" "} / {totalPages}
                </span>

              </h2>

            </div>

            <div
              className="
                w-11
                h-11
                rounded-xl
                bg-white/20
                flex
                items-center
                justify-center
              "
            >
              <FaWallet />
            </div>

          </div>

        </div>

      </div>

      {/* =====================================================
          FILTER SECTION
      ====================================================== */}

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

          <div
            className="
              w-9
              h-9
              rounded-lg
              bg-green-100
              text-green-600
              flex
              items-center
              justify-center
            "
          >
            <FaFilter />
          </div>

          <div>

            <h2 className="font-semibold text-gray-800">
              Filter Income
            </h2>

            <p className="text-xs text-gray-400">
              Search and organize your income
            </p>

          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Search */}

          <div className="relative group">

            <input
              type="text"
              placeholder="Search income..."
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
                focus:border-green-500
                focus:ring-4
                focus:ring-green-100
                transition-all
              "
            />

          </div>

          {/* Source */}

          <select
            value={source}
            onChange={handleSource}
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
              focus:border-green-500
              focus:ring-4
              focus:ring-green-100
              transition-all
            "
          >

            <option value="">
              All Sources
            </option>

            <option value="Salary">
              Salary
            </option>

            <option value="Business">
              Business
            </option>

            <option value="Freelancing">
              Freelancing
            </option>

            <option value="Investment">
              Investment
            </option>

            <option value="Gift">
              Gift
            </option>

            <option value="Other">
              Other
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
              focus:border-green-500
              focus:ring-4
              focus:ring-green-100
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

      {/* =====================================================
          INCOME TABLE
      ====================================================== */}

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

        {/* Table Heading */}

        <div
          className="
            px-5
            py-4
            border-b
            border-gray-100
            flex
            items-center
            justify-between
          "
        >

          <div>

            <h2 className="font-semibold text-gray-800">
              Income History
            </h2>

            <p className="text-xs text-gray-400 mt-1">
              Your recent income transactions
            </p>

          </div>

          <div className="text-sm text-gray-500">
            {incomes.length} records
          </div>

        </div>

        {/* Responsive table */}

        <div className="overflow-x-auto">

          <table className="w-full min-w-[750px]">

            <thead className="bg-gray-50">

              <tr>

                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Income
                </th>

                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Source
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

              {incomes.length > 0 ? (

                incomes.map((income) => (

                  <tr
                    key={income._id}
                    className="
                      border-b
                      border-gray-100
                      hover:bg-green-50/40
                      transition-all
                      duration-200
                      group
                    "
                  >

                    {/* Income title */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <div
                          className="
                            w-10
                            h-10
                            rounded-xl
                            bg-green-100
                            text-green-600
                            flex
                            items-center
                            justify-center
                            group-hover:scale-110
                            transition-transform
                          "
                        >
                          <FaWallet />
                        </div>

                        <div>

                          <p className="font-semibold text-gray-800">
                            {income.title}
                          </p>

                          <p className="text-xs text-gray-400 mt-0.5">
                            Income
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* Source */}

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
                          ${getSourceStyle(
                            income.source
                          )}
                        `}
                      >
                        {income.source}
                      </span>

                    </td>

                    {/* Amount */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-1">

                        <span className="text-green-500 text-sm">
                          +
                        </span>

                        <span className="font-bold text-green-600">
                          ₹
                          {Number(
                            income.amount
                          ).toLocaleString("en-IN")}
                        </span>

                      </div>

                    </td>

                    {/* Date */}

                    <td className="px-5 py-4">

                      <div className="text-sm text-gray-700 font-medium">

                        {new Date(
                          income.date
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
                            setSelectedIncome(income);
                            setShowModal(true);
                          }}
                          title="Edit income"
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
                            handleDelete(
                              income._id
                            )
                          }
                          title="Delete income"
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

                /* Empty State */

                <tr>

                  <td
                    colSpan="5"
                    className="py-16 text-center"
                  >

                    <div className="flex flex-col items-center">

                      <div
                        className="
                          w-16
                          h-16
                          rounded-2xl
                          bg-green-50
                          text-green-400
                          flex
                          items-center
                          justify-center
                          mb-4
                        "
                      >
                        <FaWallet className="text-2xl" />
                      </div>

                      <h3 className="font-semibold text-gray-700 text-lg">
                        No Income Found
                      </h3>

                      <p className="text-sm text-gray-400 mt-1">
                        Try changing your filters or add new income.
                      </p>

                      <button
                        onClick={() => {
                          setSelectedIncome(null);
                          setShowModal(true);
                        }}
                        className="
                          mt-5
                          bg-green-600
                          hover:bg-green-700
                          text-white
                          px-4
                          py-2
                          rounded-lg
                          text-sm
                          transition
                          hover:-translate-y-0.5
                        "
                      >

                        <span className="flex items-center gap-2">
                          <FaPlus />
                          Add Income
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

      {/* =====================================================
          PAGINATION
      ====================================================== */}

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

        <p className="text-sm text-gray-500">

          Page{" "}

          <span className="font-semibold text-gray-700">
            {page}
          </span>

          {" "}of{" "}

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
              hover:bg-green-50
              hover:text-green-600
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
              bg-green-600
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
              hover:bg-green-50
              hover:text-green-600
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

      {/* =====================================================
          INCOME MODAL
      ====================================================== */}

      {showModal && (
        <IncomeModal
          income={selectedIncome}
          onClose={() => {
            setShowModal(false);
            fetchIncome();
          }}
        />
      )}

    </div>
  );
};

export default Income;

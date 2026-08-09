// src/components/Navbar.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaSearch,
  FaMoon,
  FaSun,
  FaUserCircle,
  FaChevronDown,
} from "react-icons/fa";

const Navbar = () => {
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(false);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // =====================================================
  // PROFILE REDIRECT
  // =====================================================

  const handleProfileClick = () => {
    navigate("/profile");
  };

  return (
    <header className="w-full">

      {/* =================================================
          NAVBAR
      ================================================= */}

      <nav
        className={`
          w-full
          min-h-[72px]
          px-3
          md:px-4
          flex
          items-center
          justify-between
          rounded-2xl
          border
          transition-all
          duration-300
          shadow-sm

          ${
            darkMode
              ? "bg-slate-900 border-slate-700 text-white"
              : "bg-white border-slate-200 text-slate-800"
          }
        `}
      >

        {/* =================================================
            LEFT - LOGO
        ================================================= */}

        <div className="flex items-center">

          <button
            onClick={() => navigate("/dashboard")}
            className="
              group
              w-11
              h-11
              md:w-12
              md:h-12
              rounded-xl
              bg-blue-600
              hover:bg-blue-700
              text-white
              flex
              items-center
              justify-center
              shadow-md
              shadow-blue-100
              hover:shadow-blue-200
              hover:-translate-y-0.5
              active:scale-95
              transition-all
              duration-200
            "
          >
            <span
              className="
                text-xl
                md:text-2xl
                font-bold
                group-hover:scale-110
                transition-transform
              "
            >
              E
            </span>
          </button>

        </div>


        {/* =================================================
            SEARCH
        ================================================= */}

        <div
          className="
            hidden
            md:flex
            items-center
            flex-1
            max-w-[420px]
            mx-6
          "
        >

          <div
            className={`
              w-full
              h-[44px]
              rounded-xl
              flex
              items-center
              px-4
              gap-3
              border
              transition-all
              duration-200

              ${
                darkMode
                  ? "bg-slate-800 border-slate-700 text-slate-300"
                  : "bg-slate-50 border-slate-200 text-slate-400"
              }

              focus-within:border-blue-400
              focus-within:ring-4
              focus-within:ring-blue-50
            `}
          >

            <FaSearch
              className="
                text-sm
                shrink-0
                text-slate-400
              "
            />

            <input
              type="text"
              placeholder="Search expenses..."
              className={`
                w-full
                bg-transparent
                outline-none
                border-none
                text-sm

                ${
                  darkMode
                    ? "text-white placeholder:text-slate-500"
                    : "text-slate-700 placeholder:text-slate-400"
                }
              `}
            />

          </div>

        </div>


        {/* =================================================
            RIGHT SECTION
        ================================================= */}

        <div className="flex items-center gap-2 md:gap-3">


          {/* =================================================
              THEME BUTTON
          ================================================= */}

          <button
            onClick={() =>
              setDarkMode(!darkMode)
            }
            title={
              darkMode
                ? "Light Mode"
                : "Dark Mode"
            }
            className={`
              group
              w-10
              h-10
              md:w-11
              md:h-11
              rounded-xl
              flex
              items-center
              justify-center
              border
              transition-all
              duration-300
              hover:-translate-y-0.5
              active:scale-95

              ${
                darkMode
                  ? "bg-slate-800 border-slate-700 text-yellow-400 hover:bg-slate-700"
                  : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
              }
            `}
          >

            {darkMode ? (
              <FaSun
                className="
                  text-base
                  group-hover:rotate-45
                  transition-transform
                "
              />
            ) : (
              <FaMoon
                className="
                  text-base
                  group-hover:-rotate-12
                  transition-transform
                "
              />
            )}

          </button>


          {/* =================================================
              PROFILE
          ================================================= */}

          <button
            type="button"
            onClick={handleProfileClick}
            title="View Profile"
            className={`
              group
              h-11
              md:h-12
              px-2
              md:px-3
              rounded-xl
              flex
              items-center
              gap-2
              md:gap-3
              border
              text-left
              transition-all
              duration-200
              hover:-translate-y-0.5
              active:scale-95

              ${
                darkMode
                  ? "bg-slate-800 border-slate-700 hover:bg-slate-700"
                  : "bg-slate-50 border-slate-200 hover:bg-blue-50 hover:border-blue-100"
              }
            `}
          >

            {/* Avatar */}

            <div
              className="
                w-9
                h-9
                rounded-xl
                bg-blue-100
                text-blue-600
                flex
                items-center
                justify-center
                overflow-hidden
                border
                border-blue-200
                shrink-0
                group-hover:scale-105
                transition-transform
              "
            >

              {user?.profileImage ? (

                <img
                  src={`http://localhost:5000/uploads/${user.profileImage}`}
                  alt="Profile"
                  className="
                    w-full
                    h-full
                    object-cover
                  "
                />

              ) : (

                <FaUserCircle className="text-xl" />

              )}

            </div>


            {/* User Details */}

            <div
              className="
                hidden
                sm:block
                leading-tight
                min-w-0
              "
            >

              <p
                className={`
                  text-sm
                  font-semibold
                  truncate
                  max-w-[130px]

                  ${
                    darkMode
                      ? "text-white"
                      : "text-slate-700"
                  }
                `}
              >
                {user?.firstName || "User"}{" "}
                {user?.lastName || ""}
              </p>

              <p
                className={`
                  text-[10px]
                  truncate
                  max-w-[130px]
                  mt-0.5

                  ${
                    darkMode
                      ? "text-slate-400"
                      : "text-slate-400"
                  }
                `}
              >
                {user?.email || "Account"}
              </p>

            </div>


            {/* Arrow */}

            <FaChevronDown
              className={`
                hidden
                sm:block
                text-[10px]
                transition-transform
                duration-200
                group-hover:translate-y-0.5

                ${
                  darkMode
                    ? "text-slate-400"
                    : "text-slate-400"
                }
              `}
            />

          </button>

        </div>

      </nav>

    </header>
  );
};

export default Navbar;
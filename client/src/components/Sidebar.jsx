import { NavLink, useNavigate } from "react-router-dom";

import {
  FaHome,
  FaWallet,
  FaMoneyBillWave,
  FaPiggyBank,
  FaChartPie,
  FaFileAlt,
  FaUserCircle,
  FaSignOutAlt,
  FaBell,
  FaCog,
  FaCube,
  FaArrowUp,
} from "react-icons/fa";

import { toast } from "react-hot-toast";

const Sidebar = () => {
  const navigate = useNavigate();

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    toast.success("Logout Successful");

    navigate("/login");
  };

  // =====================================================
  // MENU ITEMS
  // =====================================================

  const menuItems = [
    {
      name: "Dashboard",
      icon: <FaHome />,
      path: "/dashboard",
    },
    {
      name: "Expenses",
      icon: <FaMoneyBillWave />,
      path: "/expenses",
    },
    {
      name: "Income",
      icon: <FaArrowUp />,
      path: "/income",
    },
    {
      name: "Budget",
      icon: <FaPiggyBank />,
      path: "/budget",
    },
    {
      name: "Analytics",
      icon: <FaChartPie />,
      path: "/analytics",
    },
    {
      name: "Reports",
      icon: <FaFileAlt />,
      path: "/reports",
    },
    {
      name: "Profile",
      icon: <FaUserCircle />,
      path: "/profile",
    },
  ];

  return (
    <aside className="h-full">

      {/* =================================================
          MAIN SIDEBAR
      ================================================= */}

      <div
        className="
          h-[650px]
          w-[285px]
          bg-white
          border
          border-slate-200
          rounded-2xl
          shadow-sm
          flex
          overflow-hidden
        "
      >

        {/* =================================================
            LEFT ICON RAIL
        ================================================= */}

        <div
          className="
            w-[68px]
            shrink-0
            border-r
            border-slate-200
            flex
            flex-col
            items-center
            bg-slate-50/70
          "
        >

          {/* =================================================
              LOGO
          ================================================= */}

          <div className="mt-4 mb-6">

            <div
              className="
                w-10
                h-10
                rounded-xl
                bg-blue-600
                text-white
                flex
                items-center
                justify-center
                shadow-md
                shadow-blue-200
              "
            >
              <FaWallet className="text-lg" />
            </div>

          </div>


          {/* =================================================
              MAIN ICONS
          ================================================= */}

          <div
            className="
              flex
              flex-col
              items-center
              gap-2
              flex-1
            "
          >

            {menuItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                title={item.name}
                className={({ isActive }) =>
                  `
                  group
                  relative
                  w-10
                  h-10
                  rounded-xl
                  flex
                  items-center
                  justify-center
                  transition-all
                  duration-200

                  ${
                    isActive
                      ? `
                        bg-blue-600
                        text-white
                        shadow-md
                        shadow-blue-200
                        scale-105
                      `
                      : `
                        text-slate-400
                        hover:bg-blue-50
                        hover:text-blue-600
                        hover:scale-105
                      `
                  }
                  `
                }
              >
                <span className="text-[15px]">
                  {item.icon}
                </span>
              </NavLink>
            ))}

          </div>


          {/* =================================================
              BOTTOM ICONS
          ================================================= */}

          <div
            className="
              flex
              flex-col
              items-center
              gap-2
              mb-5
            "
          >

            {/* Notification */}

            <button
              title="Notifications"
              className="
                w-10
                h-10
                rounded-xl
                flex
                items-center
                justify-center
                text-slate-400
                hover:bg-blue-50
                hover:text-blue-600
                hover:scale-105
                transition-all
                duration-200
              "
            >
              <FaBell className="text-[15px]" />
            </button>


            {/* Settings */}

            <button
              title="Settings"
              className="
                w-10
                h-10
                rounded-xl
                flex
                items-center
                justify-center
                text-slate-400
                hover:bg-blue-50
                hover:text-blue-600
                hover:scale-105
                transition-all
                duration-200
              "
            >
              <FaCog className="text-[15px]" />
            </button>

          </div>

        </div>


        {/* =================================================
            RIGHT MENU PANEL
        ================================================= */}

        <div
          className="
            flex-1
            flex
            flex-col
            min-w-0
            bg-white
          "
        >

          {/* =================================================
              BRAND / WORKSPACE
          ================================================= */}

          <div className="px-4 pt-5 pb-4">

            <div className="flex items-center gap-3">

              <div
                className="
                  w-9
                  h-9
                  rounded-xl
                  bg-blue-50
                  text-blue-600
                  flex
                  items-center
                  justify-center
                  border
                  border-blue-100
                "
              >
                <FaWallet className="text-sm" />
              </div>

              <div className="min-w-0">

                <h2
                  className="
                    text-[17px]
                    font-bold
                    text-slate-800
                    truncate
                  "
                >
                  Expense Tracker
                </h2>

                <p
                  className="
                    text-[10px]
                    text-slate-400
                    mt-0.5
                  "
                >
                  Personal Finance
                </p>

              </div>

            </div>

          </div>


          {/* =================================================
              SECTION LABEL
          ================================================= */}

          <div className="px-4 mb-3">

            <div
              className="
                flex
                items-center
                justify-between
                px-2
                py-2
                rounded-lg
                bg-slate-50
                border
                border-slate-100
              "
            >

              <span
                className="
                  text-[11px]
                  font-medium
                  text-slate-500
                "
              >
                Manage finances
              </span>

              <FaWallet
                className="
                  text-[10px]
                  text-blue-400
                "
              />

            </div>

          </div>


          {/* =================================================
              MENU
          ================================================= */}

          <nav className="px-3 flex-1 overflow-y-auto">

            <p
              className="
                px-2
                mb-2
                text-[10px]
                uppercase
                tracking-wider
                font-bold
                text-slate-400
              "
            >
              Menu
            </p>


            <div className="space-y-1">

              {menuItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `
                    group
                    relative
                    flex
                    items-center
                    gap-3
                    px-3
                    py-2.5
                    rounded-xl
                    text-[14px]
                    font-medium
                    transition-all
                    duration-200

                    ${
                      isActive
                        ? `
                          bg-blue-50
                          text-blue-700
                          border
                          border-blue-100
                          shadow-sm
                        `
                        : `
                          text-slate-600
                          border
                          border-transparent
                          hover:bg-slate-50
                          hover:text-blue-600
                          hover:border-slate-100
                        `
                    }
                    `
                  }
                >

                  {({ isActive }) => (
                    <>

                      {/* Active indicator */}

                      {isActive && (
                        <span
                          className="
                            absolute
                            left-0
                            top-1/2
                            -translate-y-1/2
                            w-1
                            h-6
                            rounded-r-full
                            bg-blue-600
                          "
                        />
                      )}


                      {/* Icon */}

                      <span
                        className={`
                          w-8
                          h-8
                          rounded-lg
                          flex
                          items-center
                          justify-center
                          transition-all
                          duration-200

                          ${
                            isActive
                              ? "bg-blue-600 text-white shadow-sm"
                              : "bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600"
                          }
                        `}
                      >
                        <span className="text-[13px]">
                          {item.icon}
                        </span>
                      </span>


                      {/* Text */}

                      <span className="truncate">
                        {item.name}
                      </span>

                    </>
                  )}

                </NavLink>
              ))}

            </div>

          </nav>


          {/* =================================================
              USER / LOGOUT
          ================================================= */}

          <div
            className="
              p-3
              pt-4
              border-t
              border-slate-100
            "
          >

            {/* Logout */}

            <button
              onClick={handleLogout}
              className="
                group
                relative
                w-full
                flex
                items-center
                gap-3
                px-3
                py-2.5
                rounded-xl
                text-[13px]
                font-medium
                text-slate-500
                border
                border-transparent
                hover:bg-red-50
                hover:text-red-600
                hover:border-red-100
                transition-all
                duration-200
              "
            >

              <span
                className="
                  w-8
                  h-8
                  rounded-lg
                  bg-slate-50
                  text-slate-400
                  flex
                  items-center
                  justify-center
                  group-hover:bg-red-100
                  group-hover:text-red-600
                  transition-all
                "
              >
                <FaSignOutAlt className="text-[13px]" />
              </span>

              <span>
                Logout
              </span>

            </button>

          </div>

        </div>

      </div>

    </aside>
  );
};

export default Sidebar;
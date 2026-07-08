import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Clock3,
  UserCircle,
  LogOut,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  const menus = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/clinic/dashboard",
    },
    {
      title: "Doctors",
      icon: Users,
      path: "/clinic/doctors",
    },
    {
      title: "Appointments",
      icon: CalendarDays,
      path: "/clinic/appointments",
    },
    {
      title: "Slots",
      icon: Clock3,
      path: "/clinic/slots",
    },
    {
      title: "Profile",
      icon: UserCircle,
      path: "/clinic/profile",
    },
  ];

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <aside className="w-72 bg-[#161616] border-r border-[#2A2A2A] min-h-screen flex flex-col justify-between">

      <div>

        {/* Logo */}

        <div className="h-20 flex items-center justify-center border-b border-[#2A2A2A]">
          <h1 className="text-2xl font-bold text-[#D62828]">
            PabsMed
          </h1>
        </div>

        {/* Menu */}

        <div className="p-4 space-y-2">

          {menus.map((menu) => {

            const Icon = menu.icon;

            return (

              <NavLink
                key={menu.title}
                to={menu.path}
                className={({ isActive }) =>
                  `w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive
                      ? "bg-[#D62828] text-white"
                      : "text-gray-300 hover:bg-[#242424] hover:text-white"
                  }`
                }
              >
                <Icon size={20} />

                <span>{menu.title}</span>

              </NavLink>

            );
          })}

        </div>

      </div>

      {/* Logout */}

      <div className="p-4">

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 bg-[#D62828] py-3 rounded-xl hover:bg-red-700 transition text-white"
        >
          <LogOut size={18} />

          Logout

        </button>

      </div>

    </aside>
  );
};

export default Sidebar;
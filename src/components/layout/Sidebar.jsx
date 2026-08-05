import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Settings,
  LogOut,
  ShieldCheck,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Visitors",
    path: "/visitors",
    icon: Users,
  },
  {
    name: "Add Visitor",
    path: "/add-visitor",
    icon: UserPlus,
  },
];

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col justify-between border-r border-gray-200 bg-white shadow-md">
      {/* Top Section */}
      <div>
        {/* Logo */}
        <div className="flex h-16 items-center pl-8  border-gray-200">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-black">
            <ShieldCheck className="text-white" size={26} />
          </div>

          <div className="ml-3">
            <h1 className="text-xl font-bold text-blue-700">
              Proton
            </h1>
            <p className="text-sm text-gray-500">
              Security Portal
            </p>
          </div>
        </div>

        {/* Menu */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-4 py-3  transition-all duration-200  ${
                    isActive
                      ? "bg-blue-50 text-blue-600 border-l-4 border-blue-700"
                      : "text-gray-700 hover:bg-gray-100"
                  }`
                }
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-200 p-4">
        {/* Settings */}
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `mb-2 flex items-center gap-3 rounded-lg px-4 py-3 transition ${
              isActive
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>

        {/* Logout */}
        <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-red-600 transition hover:bg-red-50">
          <LogOut size={20} />
          <span>Logout</span>
        </button>

        {/* Footer */}
        <div className="mt-6 border-t border-gray-200 pt-4 text-center">
          <p className="text-xs text-gray-500">
            Proton Security Portal
          </p>
          <p className="text-xs text-gray-400">
            Version 1.0.0
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
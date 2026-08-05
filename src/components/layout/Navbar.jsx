import { Bell, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <header className="fixed top-0 left-64 right-0 z-50 h-16 border-b border-gray-200 bg-white shadow-sm">

      <div className="flex h-full items-center justify-end gap-4 px-6 ">

        {/* Notification */}
        <button className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 transition hover:bg-gray-200">
          <Bell size={20} />

          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-semibold text-white">
            3
          </span>
        </button>

        {/* Profile */}
        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 transition hover:bg-gray-200">
          <UserCircle size={28} className="text-blue-600" />
        </button>

      </div>

    </header>
  );
}

export default Navbar;
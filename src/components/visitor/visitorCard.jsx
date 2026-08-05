import {
  Eye,
  Pencil,
  Trash2,
  LogOut,
  LogIn,
} from "lucide-react";

function VisitorCard({
  visitor,
  onView,
  onEdit,
  onDelete,
  onToggleStatus,
}) {
  const initials = visitor.visitorName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">

      <div className="flex items-center justify-between">

        {/* Left Side */}
        <div className="flex items-center gap-5">

          {/* Avatar */}
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-600">
            {initials}
          </div>

          {/* Name & Status */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800">
              {visitor.visitorName}
            </h2>

            <span
              className={`mt-2 inline-flex rounded-full px-4 py-1 text-sm font-medium ${
                visitor.status === "Checked In"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {visitor.status}
            </span>
          </div>

        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">

          {/* View */}
          <button
            onClick={() => onView(visitor)}
            className="rounded-xl bg-blue-50 p-3 text-blue-600 transition hover:bg-blue-100"
          >
            <Eye size={20} />
          </button>

          {/* Edit */}
          <button
            onClick={() => onEdit(visitor)}
            className="rounded-xl bg-yellow-50 p-3 text-yellow-600 transition hover:bg-yellow-100"
          >
            <Pencil size={20} />
          </button>

          {/* Delete */}
          <button
            onClick={() => onDelete(visitor.id)}
            className="rounded-xl bg-red-50 p-3 text-red-600 transition hover:bg-red-100"
          >
            <Trash2 size={20} />
          </button>

          {/* Check In / Check Out */}
          <button
            onClick={() => onToggleStatus(visitor.id)}
            className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition ${
              visitor.status === "Checked In"
                ? "bg-red-500 hover:bg-red-600"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {visitor.status === "Checked In" ? (
              <>
                <LogOut size={18} />
                Check Out
              </>
            ) : (
              <>
                <LogIn size={18} />
                Check In
              </>
            )}
          </button>

        </div>

      </div>

    </div>
  );
}

export default VisitorCard;
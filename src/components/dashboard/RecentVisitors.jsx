import { MoreVertical } from "lucide-react";
import { useSelector } from "react-redux";


function RecentVisitors() {

   const visitors = useSelector(
    (state) => state.visitor.visitors
  );

  console.log(visitors);
  return (
    <div className="mt-8 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

      {/* Header */}
      <div className="border-b px-6 py-4">
        <h2 className="text-lg font-semibold text-gray-800">
          Recent Visitors
        </h2>
        <p className="text-sm text-gray-500">
          Latest visitor check-ins and check-outs
        </p>
      </div>

      {/* Table */}
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr className="text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
            <th className="px-6 py-4">Visitor</th>
            <th className="px-6 py-4">Flat / Unit</th>
            <th className="px-6 py-4">Purpose</th>
            <th className="px-6 py-4">Check-In Time</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {visitors.map((visitor) => (
            <tr
              key={visitor.id}
              className="border-t hover:bg-gray-50"
            >
              {/* Visitor */}
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-600">
                    {visitor.visitorName
                      .split(" ")
                      .map((word) => word[0])
                      .join("")}
                  </div>

                  <div>
                    <h3 className="font-medium text-gray-800">
                      {visitor.visitorName}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {visitor.phoneNumber}
                    </p>
                  </div>
                </div>
              </td>

              {/* Flat */}
              <td className="px-6 py-4 text-gray-700">
                {visitor.flatNumber}
              </td>

              {/* Purpose */}
              <td className="px-6 py-4 text-gray-700">
                {visitor.purpose}
              </td>

              {/* Time */}
              <td className="px-6 py-4 text-gray-700">
                {visitor.checkInTime}
              </td>

              {/* Status */}
              <td className="px-6 py-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    visitor.status === "Checked In"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {visitor.status}
                </span>
              </td>

              {/* Action */}
              <td className="px-6 py-4 text-center">
                <button className="rounded-md p-2 hover:bg-gray-100">
                  <MoreVertical size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

     
    </div>
  );
}

export default RecentVisitors;
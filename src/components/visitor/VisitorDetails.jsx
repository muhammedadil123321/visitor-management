import {
  Phone,
  Building2,
  FileText,
  Clock,
  X,
} from "lucide-react";

function VisitorDetails({ visitor, onClose }) {
  if (!visitor) return null;

  const initials = visitor.visitorName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">

      {/* Modal Card */}
      <div className="relative w-full max-w-lg rounded-2xl  bg-white p-8 shadow-2xl">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-lg p-2 text-gray-500 transition hover:bg-gray-100"
        >
          <X size={20} />
        </button>

        {/* Title */}
        <h2 className="text-center text-2xl font-bold text-gray-800">
          Visitor Details
        </h2>

        {/* Avatar */}
        <div className="mt-8 flex  items-center">

          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-3xl font-bold text-blue-600">
            {initials}
          </div>



        <div className="flex flex-col justify-center pl-6 gap-2">
          <h3 className=" text-2xl font-semibold text-gray-800">
            {visitor.visitorName}
          </h3>

          <span
            className={` rounded-full px-4 py-1 text-sm font-medium ${
              visitor.status === "Checked In"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {visitor.status}
          </span>

          </div>

        </div>

        {/* Details */}
        <div className="mt-10 grid grid-cols-2 gap-5">

          <div className="flex items-center gap-4 rounded-lg border p-4">
            <Phone className="text-blue-600" />
            <div>
              <p className="text-sm text-gray-500">Phone Number</p>
              <p className="font-medium">{visitor.phoneNumber}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-lg border p-4">
            <Building2 className="text-green-600" />
            <div>
              <p className="text-sm text-gray-500">Flat Number</p>
              <p className="font-medium">{visitor.flatNumber}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-lg border p-4">
            <FileText className="text-purple-600" />
            <div>
              <p className="text-sm text-gray-500">Purpose</p>
              <p className="font-medium">{visitor.purpose}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-lg border p-4">
            <Clock className="text-orange-600" />
            <div>
              <p className="text-sm text-gray-500">Check In Time</p>
              <p className="font-medium">
                {visitor.checkInTime || "--"}
              </p>
            </div>
          </div>


          {/* Check Out Time */}
<div className="flex items-center gap-4 rounded-lg border p-4">
  <Clock className="text-red-600" />

  <div>
    <p className="text-sm text-gray-500">
      Check Out Time
    </p>

    <p className="font-medium">
      {visitor.checkOutTime || "Not Checked Out"}
    </p>
  </div>
</div>

        </div>

        {/* Footer */}
        <div className="mt-8 flex justify-end">

         

        </div>

      </div>

    </div>
  );
}

export default VisitorDetails;
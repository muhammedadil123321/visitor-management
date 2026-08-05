import { X, Phone, Building2, FileText, Clock } from "lucide-react";

function VisitorInfoView({ visitor, onClose }) {
  if (!visitor) return null;

  const initials = visitor.visitorName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between">

          <h2 className="text-xl font-bold">
            Visitor Details
          </h2>

          <button onClick={onClose}>
            <X />
          </button>

        </div>

        <div className="mt-6 flex flex-col items-center">

          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-600">
            {initials}
          </div>

          <h3 className="mt-3 text-xl font-semibold">
            {visitor.visitorName}
          </h3>

        </div>

        <div className="mt-8 space-y-5">

          <div className="flex items-center gap-3">
            <Phone className="text-blue-600" />
            <div>
              <p className="text-sm text-gray-500">
                Phone Number
              </p>

              <p>{visitor.phoneNumber}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Building2 className="text-green-600" />
            <div>
              <p className="text-sm text-gray-500">
                Flat Number
              </p>

              <p>{visitor.flatNumber}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <FileText className="text-purple-600" />
            <div>
              <p className="text-sm text-gray-500">
                Purpose
              </p>

              <p>{visitor.purpose}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Clock className="text-orange-600" />
            <div>
              <p className="text-sm text-gray-500">
                Status
              </p>

              <p>{visitor.status}</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default VisitorInfoView;
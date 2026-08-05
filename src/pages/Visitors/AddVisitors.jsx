import { User, Phone, Building2, FileText } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";

import { addVisitor } from "../../redux/visitorSlice";

function AddVisitor() {
  const initialVisitor = {
    visitorName: "",
    phoneNumber: "",
    flatNumber: "",
    purpose: "",
  };

  const [visitor, setVisitor] = useState(initialVisitor);
  const dispatch = useDispatch();
  console.log(visitor);

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      addVisitor({
        id: Date.now(),
        ...visitor,
        status: "Checked In",
        checkInTime: new Date().toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "short",
        }),
        checkOutTime: null,
      }),
    );

    setVisitor(initialVisitor);
  };

  const handleChange = (e) => {
    setVisitor({
      ...visitor,
      [e.target.name]: e.target.value,
    });
  };
  const handlereset = () => {
    setVisitor(initialVisitor);
  };

  return (
    <div className="min-h-full  ">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Add New Visitor</h1>

        <p className="mt-2 text-gray-500">
          Register a visitor for apartment entry.
        </p>
      </div>

      {/* Form Card */}
      <div className="max-w-3xl rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-6 text-xl font-semibold text-gray-800">
          Visitor Information
        </h2>

        <form className="" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Visitor Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Visitor Name
              </label>

              <div className="relative">
                <User
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="visitorName"
                  value={visitor.visitorName}
                  onChange={handleChange}
                  placeholder="Enter visitor name"
                  className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>
            </div>

            {/* Mobile Number */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Mobile Number
              </label>

              <div className="relative">
                <Phone
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="tel"
                  name="phoneNumber"
                  value={visitor.phoneNumber}
                  onChange={handleChange}
                  placeholder="Enter mobile number"
                  className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>
            </div>

            {/* Flat Number */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Flat Number
              </label>

              <div className="relative">
                <Building2
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="flatNumber"
                  value={visitor.flatNumber}
                  onChange={handleChange}
                  placeholder="Ex: A-204"
                  className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>
            </div>

            {/* Purpose */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Purpose
              </label>

              <div className="relative">
                <FileText
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <select
                  value={visitor.purpose}
                  onChange={handleChange}
                  name="purpose"
                  className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                >
                  <option value="">Select Purpose</option>
                  <option>Personal Visit</option>
                  <option>Delivery</option>
                  <option>Maintenance</option>
                  <option>Utilities</option>
                  <option>Guest</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex justify-end gap-4">
            <button
              type="button"
              className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
              onClick={handlereset}
            >
              Reset
            </button>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Register Visitor
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddVisitor;

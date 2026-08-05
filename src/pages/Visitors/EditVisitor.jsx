import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { updateVisitor } from "../../redux/visitorSlice";

import {
  Building2,
  FileText,
  Phone,
  User,
} from "lucide-react";

function EditVisitor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const visitors = useSelector((state) => state.visitor.visitors);

  const visitor = visitors.find(
    (v) => v.id === Number(id)
  );
console.log(visitor)
  // If visitor not found
  if (!visitor) {
    return (
      <div className="rounded-xl bg-white p-10 shadow">
        <h2 className="text-2xl font-bold">
          Visitor Not Found
        </h2>
      </div>
    );
  }

  const [formData, setFormData] = useState(visitor);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleReset = () => {
    setFormData(visitor);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(updateVisitor(formData));

    navigate("/visitors");
  };

  return (
    <div className="max-w-3xl rounded-xl border border-gray-200 bg-white p-8 shadow-sm">

      <h2 className="mb-6 text-xl font-semibold text-gray-800">
        Edit Visitor
      </h2>

      <form onSubmit={handleSubmit}>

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
                value={formData.visitorName}
                onChange={handleChange}
                placeholder="Enter visitor name"
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />

            </div>

          </div>

          {/* Phone */}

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
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="Enter mobile number"
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />

            </div>

          </div>

          {/* Flat */}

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
                value={formData.flatNumber}
                onChange={handleChange}
                placeholder="A-203"
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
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
                name="purpose"
                value={formData.purpose}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-4 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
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
            onClick={handleReset}
            className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 hover:bg-gray-100"
          >
            Reset
          </button>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
          >
            Update Visitor
          </button>

        </div>

      </form>

    </div>
  );
}

export default EditVisitor;
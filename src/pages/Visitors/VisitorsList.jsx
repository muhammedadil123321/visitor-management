import { Search, UserPlus } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toggleStatus } from "../../redux/visitorSlice";
import VisitorCard from "../../components/visitor/VisitorCard";
import VisitorDetails from "../../components/visitor/VisitorDetails";
import { deleteVisitor } from "../../redux/visitorSlice";

function VisitorsList() {
  // Redux Data
  const visitors = useSelector((state) => state.visitor.visitors);

  // Selected Visitor
  const [selectedVisitor, setSelectedVisitor] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

const filteredVisitors = visitors.filter((visitor) => {
  const matchesSearch = visitor.visitorName
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesFilter =
    filter === "All" || visitor.status === filter;

  return matchesSearch && matchesFilter;
});

  // View
  const handleView = (visitor) => {
    setSelectedVisitor(visitor);
  };

  // Close Details
  const handleClose = () => {
    setSelectedVisitor(null);
  };

  // Edit
  const handleEdit = (visitor) => {
    navigate(`/edit-visitor/${visitor.id}`);
  };

  const handleDelete = (id) => {
    dispatch(deleteVisitor(id));
  };

  // Status
  const handleToggleStatus = (id) => {
    dispatch(toggleStatus(id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Visitors</h1>

        <p className="mt-2 text-gray-500">
          Manage all registered apartment visitors.
        </p>
      </div>

      {/* Toolbar */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Left */}
          <div className="flex flex-1 flex-col gap-4 md:flex-row">
            {/* Search */}
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search visitor..."
                className="w-full rounded-lg border border-gray-300 py-3 pl-11 pr-4 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            {/* Filter */}
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            >
              <option value="All">All Visitors</option>
              <option value="Checked In">Checked In</option>
              <option value="Checked Out">Checked Out</option>
            </select>
          </div>

          {/* Add Visitor */}
          <Link to="/add-visitor">
            <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700">
              <UserPlus size={18} />
              Add Visitor
            </button>
          </Link>
        </div>
      </div>

      {/* Visitor List */}

      {filteredVisitors.length > 0 ? (
        <div className="space-y-4">
          {filteredVisitors.map((visitor) => (
            <VisitorCard
              key={visitor.id}
              visitor={visitor}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggleStatus={handleToggleStatus}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white py-12 text-center">
          <h2 className="text-xl font-semibold text-gray-700">
            No Visitors Found
          </h2>

          <p className="mt-2 text-gray-500">
            Register your first visitor to see them here.
          </p>
        </div>
      )}

      {/* Visitor Details */}

      {selectedVisitor && (
        <VisitorDetails visitor={selectedVisitor} onClose={handleClose} />
      )}
    </div>
  );
}

export default VisitorsList;

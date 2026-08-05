function StatCard({ title, value, icon: Icon, iconBg, iconColor }) {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconBg}`}
        >
          <Icon size={22} className={iconColor} />
        </div>
      </div>

      <h3 className="mt-5 text-xs font-semibold uppercase tracking-wider text-gray-500">
        {title}
      </h3>

      <h2 className="mt-2 text-4xl font-bold text-gray-900">
        {value}
      </h2>
    </div>
  );
}

export default StatCard;
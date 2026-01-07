function KPICard({ title, value, change }) {
  const isPositive = change.startsWith("+");

  return (
    <div className="bg-white rounded-xl shadow p-5 hover:shadow-lg transition">
      <p className="text-sm text-gray-500">{title}</p>

      <h2 className="text-2xl font-bold mt-2 text-gray-800">
        {value}
      </h2>

      <p
        className={`text-sm mt-1 font-medium ${
          isPositive ? "text-green-600" : "text-red-600"
        }`}
      >
        {change}
      </p>
    </div>
  );
}

export default KPICard;

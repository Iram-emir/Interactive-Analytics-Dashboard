import { useState } from "react";
import { tableData } from "../data/tableData";

function DataTable() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredData = tableData.filter((item) => {
    const matchName = item.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = status === "All" || item.status === status;
    return matchName && matchStatus;
  });

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
        <h2 className="text-lg font-semibold text-gray-800">
          Recent Transactions
        </h2>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          >
            <option>All</option>
            <option>Completed</option>
            <option>Pending</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-gray-600 border-b">
            <tr>
              <th className="py-2">Customer</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.map((item) => (
              <tr key={item.id} className="border-b last:border-0">
                <td className="py-2">{item.name}</td>
                <td>{item.date}</td>
                <td>{item.amount}</td>
                <td>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      item.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DataTable;

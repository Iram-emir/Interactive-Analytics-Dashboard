import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { salesData } from "../data/salesData";

function SalesChart() {
  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        Sales Overview
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={salesData}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="sales"
            stroke="#2563eb"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SalesChart;

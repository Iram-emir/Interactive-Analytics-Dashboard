import Navbar from "../components/Navbar";
import KPICard from "../components/KPICard";
import SalesChart from "../components/SalesChart";
import DataTable from "../components/DataTable";

function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Analytics Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          <KPICard title="Total Sales" value="$125,430" change="+12.5%" />
          <KPICard title="New Users" value="1,232" change="+8.1%" />
          <KPICard title="Active Sessions" value="7,842" change="-5.4%" />
          <KPICard title="Conversion Rate" value="4.7%" change="+0.3%" />
        </div>

        {/* Sales Chart */}
        <SalesChart />

        {/* Data Table */}
        <DataTable />
      </div>
    </div>
  );
}

export default Dashboard;


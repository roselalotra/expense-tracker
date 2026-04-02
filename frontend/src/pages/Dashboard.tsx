import { useEffect, useState } from "react";
import { fetchDashboard } from "../services/dashboard.service";
import { DashboardData } from "../types";
import SummaryCard from "../components/SummaryCard";
import CategoryChart from "../components/CategoryChart";
import TransactionList from "../components/TransactionList";

const Dashboard = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const result = await fetchDashboard();
      setData(result);
    } catch (err: any) {
      setError(
        err?.response?.data?.error?.message || "Unable to load dashboard",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <p className="p-6">Loading...</p>;
  if (error || !data)
    return <p className="p-6 text-red-500">{error || "No data"}</p>;

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SummaryCard
          title="Total Income"
          value={data.totalIncome}
          color="#10b981"
        />
        <SummaryCard
          title="Total Expense"
          value={data.totalExpense}
          color="#ef4444"
        />
        <SummaryCard title="Balance" value={data.balance} color="#2563eb" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <CategoryChart data={data.categoryDistribution} />
        </div>
        <div>
          <TransactionList
            transactions={data.recent}
            onDelete={async () => {
              await load();
            }}
          />
        </div>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-lg font-semibold mb-2">Budget Alerts</h2>
        <div className="space-y-2">
          {data.budgetAlerts.filter((a) => a.alert).length === 0 && (
            <p>No budget alerts</p>
          )}
          {data.budgetAlerts
            .filter((a) => a.alert)
            .map((alert) => (
              <p key={alert.category} className="text-orange-600">
                {alert.category}: spent {alert.spent.toFixed(2)}/
                {alert.limit.toFixed(2)} (over budget)
              </p>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

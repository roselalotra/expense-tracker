import { useEffect, useState } from "react";
import { fetchBudgets, createBudget } from "../services/budget.service";
import { Budget } from "../types";
import BudgetForm from "../components/BudgetForm";
import BudgetList from "../components/BudgetList";

const Budgets = () => {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchBudgets();
      setBudgets(data);
    } catch (err: any) {
      setError(err?.response?.data?.error?.message || "Could not load budgets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (payload: { category: string; limit: number }) => {
    await createBudget(payload);
    await load();
  };

  if (loading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="p-6 space-y-4">
      <BudgetForm onSubmit={handleAdd} />
      <BudgetList budgets={budgets} />
    </div>
  );
};

export default Budgets;

import { Budget } from "../types";

const BudgetList = ({ budgets }: { budgets: Budget[] }) => (
  <div className="bg-white rounded-lg shadow p-4">
    <h2 className="text-lg font-semibold mb-3">Budgets</h2>
    {budgets.length === 0 ? (
      <p>No budgets yet.</p>
    ) : (
      budgets.map((b) => (
        <div
          key={b._id}
          className="flex justify-between border p-2 rounded mb-2"
        >
          <div>
            <p className="font-semibold">{b.category}</p>
            <p className="text-sm">Limit: {b.limit.toFixed(2)}</p>
          </div>
        </div>
      ))
    )}
  </div>
);

export default BudgetList;

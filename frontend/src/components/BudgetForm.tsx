import { useState } from "react";

interface Props {
  onSubmit: (payload: { category: string; limit: number }) => Promise<void>;
}

const BudgetForm = ({ onSubmit }: Props) => {
  const [category, setCategory] = useState("Food");
  const [limit, setLimit] = useState(""); // change to string
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const numericLimit = Number(limit);

    if (numericLimit <= 0) {
      setError("Limit must be positive");
      return;
    }

    setError("");
    await onSubmit({ category, limit: numericLimit });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white rounded-lg shadow space-y-3"
    >
      {error && <p className="text-red-500">{error}</p>}

      <div className="grid grid-cols-2 gap-2">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded p-2"
        >
          {[
            "Food",
            "Rent/Mortgage",
            "Utilities",
            "Transportation",
            "Entertainment",
            "Shopping",
            "Health",
            "Other",
          ].map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <input
          type="number"
          value={limit}
          onChange={(e) => setLimit(e.target.value)}
          placeholder="Limit"
          className="border rounded p-2"
        />
      </div>

      <button className="bg-green-600 text-white px-4 py-2 rounded">
        Save Budget
      </button>
    </form>
  );
};

export default BudgetForm;

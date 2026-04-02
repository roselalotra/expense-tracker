import { FormEvent, useState } from "react";
import { Transaction } from "../types";

interface Props {
  initial?: Partial<Transaction>;
  onSubmit: (payload: Partial<Transaction>) => Promise<void>;
  submitLabel: string;
}

const categories = [
  "Food",
  "Rent/Mortgage",
  "Utilities",
  "Transportation",
  "Entertainment",
  "Shopping",
  "Health",
  "Other",
];

const TransactionForm = ({ initial = {}, onSubmit, submitLabel }: Props) => {
  const [type, setType] = useState<"income" | "expense">(
    initial.type || "expense",
  );
  const [amount, setAmount] = useState(
    initial.amount !== undefined && initial.amount !== null
      ? String(initial.amount)
      : "",
  );
  const [date, setDate] = useState(
    initial.date?.slice(0, 10) || new Date().toISOString().slice(0, 10),
  );
  const [category, setCategory] = useState(initial.category || categories[0]);
  const [note, setNote] = useState(initial.note || "");
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0)
      return setError("Amount must be greater than 0");
    if (type === "expense" && !category)
      return setError("Category is required for expense");
    setError("");

    await onSubmit({
      type,
      amount: parsedAmount,
      date,
      category: type === "expense" ? category : undefined,
      note,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white rounded-lg shadow space-y-3"
    >
      {error && <p className="text-red-500">{error}</p>}
      <div className="flex gap-2">
        <label className="flex-1">
          Type
          <select
            value={type}
            onChange={(e) => setType(e.target.value as "income" | "expense")}
            className="w-full border rounded p-2"
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>
        <label className="flex-1">
          Amount
          <input
            type="text"
            inputMode="decimal"
            value={amount}
            onChange={(e) => {
              const raw = e.target.value;
              const cleaned = raw.replace(/^0+(?=\d)/, "");
              if (/^\d*(\.\d*)?$/.test(cleaned)) {
                setAmount(cleaned);
              }
            }}
            className="w-full border rounded p-2"
            required
            min="0.01"
            step="0.01"
          />
        </label>
      </div>
      <div className="flex gap-2">
        <label className="flex-1">
          Date
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border rounded p-2"
            required
          />
        </label>
        {type === "expense" && (
          <label className="flex-1">
            Category
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border rounded p-2"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      <label>
        Note
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full border rounded p-2"
        ></textarea>
      </label>
      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        {submitLabel}
      </button>
    </form>
  );
};

export default TransactionForm;

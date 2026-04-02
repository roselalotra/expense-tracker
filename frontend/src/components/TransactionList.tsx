import { Transaction } from "../types";

interface Props {
  transactions: Transaction[];
  onDelete: (id: string) => Promise<void>;
}

const TransactionList = ({ transactions, onDelete }: Props) => (
  <div className="bg-white rounded-lg shadow p-4">
    <h2 className="text-lg font-semibold mb-3">Recent Transactions</h2>
    <div className="grid gap-2">
      {transactions.length === 0 ? (
        <p>No transactions yet.</p>
      ) : (
        transactions.map((tx) => (
          <div key={tx._id} className="flex justify-between border p-2 rounded">
            <div>
              <p className="font-semibold">
                {tx.type.toUpperCase()} - {tx.amount.toFixed(2)}
              </p>
              <p className="text-sm text-gray-600">
                {new Date(tx.date).toLocaleDateString()} •{" "}
                {tx.category || "N/A"}
              </p>
              <p className="text-sm">{tx.note || "No note"}</p>
            </div>
            <button onClick={() => onDelete(tx._id)} className="text-red-500">
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  </div>
);

export default TransactionList;

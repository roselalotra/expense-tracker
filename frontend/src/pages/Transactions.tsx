import { useEffect, useState } from "react";
import {
  fetchTransactions,
  createTransaction,
  deleteTransaction,
} from "../services/transaction.service";
import { Transaction } from "../types";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";

const Transactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTransactions = async () => {
    setLoading(true);
    try {
      const data = await fetchTransactions();
      setTransactions(data);
    } catch (err: any) {
      setError(
        err?.response?.data?.error?.message || "Failed to fetch transactions",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  const handleAdd = async (payload: Partial<Transaction>) => {
    await createTransaction(payload);
    await loadTransactions();
  };

  const handleDelete = async (id: string) => {
    await deleteTransaction(id);
    await loadTransactions();
  };

  if (loading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="p-6 space-y-4">
      <TransactionForm onSubmit={handleAdd} submitLabel="Add Transaction" />
      <TransactionList transactions={transactions} onDelete={handleDelete} />
    </div>
  );
};

export default Transactions;

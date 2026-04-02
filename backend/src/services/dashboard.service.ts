import {
  getUserTransactionsByMonth,
  aggregateByCategory,
} from "../repositories/transaction.repository";
import { getBudgetsForUser } from "../repositories/budget.repository";

export const getDashboardData = async (
  userId: string,
  month: number,
  year: number,
) => {
  const start = new Date(year, month, 1);
  const end = new Date(year, month + 1, 1);
  const transactions = await getUserTransactionsByMonth(userId, month, year);

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);
  const balance = totalIncome - totalExpense;
  const recent = transactions.slice(0, 10);
  const categoryDistribution = await aggregateByCategory(userId, start, end);
  const budgets = await getBudgetsForUser(userId);

  const alerts = budgets.map((b) => {
    const spent =
      categoryDistribution.find((c) => c.category === b.category)?.total || 0;
    return {
      category: b.category,
      limit: b.limit,
      spent,
      alert: spent >= b.limit,
    };
  });

  return {
    totalIncome,
    totalExpense,
    balance,
    recent,
    categoryDistribution,
    budgetAlerts: alerts,
  };
};

import {
  createTransaction,
  deleteTransaction,
  getTransactionById,
  getTransactionsForUser,
  getUserTransactionsByMonth,
  updateTransaction,
  aggregateByCategory,
} from "../repositories/transaction.repository";

export const addTransaction = async (userId: string, payload: any) => {
  const transaction = { ...payload, user: userId };
  return createTransaction(transaction);
};

export const listTransactions = (userId: string, page = 1, limit = 20) => {
  const skip = (page - 1) * limit;
  return getTransactionsForUser(userId, limit, skip);
};

export const editTransaction = async (
  id: string,
  userId: string,
  payload: any,
) => {
  const existing = await getTransactionById(id);
  if (!existing || existing.user.toString() !== userId)
    throw { status: 404, message: "Transaction not found" };
  return updateTransaction(id, payload);
};

export const removeTransaction = async (id: string, userId: string) => {
  const existing = await getTransactionById(id);
  if (!existing || existing.user.toString() !== userId)
    throw { status: 404, message: "Transaction not found" };
  return deleteTransaction(id);
};

export const getMonthTransactions = async (
  userId: string,
  month: number,
  year: number,
) => {
  return getUserTransactionsByMonth(userId, month, year);
};

export const categoryExpenses = (userId: string, start: Date, end: Date) =>
  aggregateByCategory(userId, start, end);

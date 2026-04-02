import Transaction, { ITransaction } from "../models/Transaction";
import mongoose from "mongoose";

export const createTransaction = (payload: Partial<ITransaction>) =>
  new Transaction(payload).save();
export const getTransactionById = (id: string) => Transaction.findById(id);
export const updateTransaction = (id: string, payload: Partial<ITransaction>) =>
  Transaction.findByIdAndUpdate(id, payload, { new: true });
export const deleteTransaction = (id: string) =>
  Transaction.findByIdAndDelete(id);
export const getTransactionsForUser = (userId: string, limit = 20, skip = 0) =>
  Transaction.find({ user: userId }).sort({ date: -1 }).limit(limit).skip(skip);

export const getUserTransactionsByMonth = async (
  userId: string,
  month: number,
  year: number,
) => {
  const start = new Date(year, month, 1);
  const end = new Date(year, month + 1, 1);
  return Transaction.find({
    user: userId,
    date: { $gte: start, $lt: end },
  }).sort({ date: -1 });
};

export const aggregateByCategory = (userId: string, start: Date, end: Date) => {
  return Transaction.aggregate([
    {
      $match: {
        user: new mongoose.Types.ObjectId(userId),
        type: "expense",
        date: { $gte: start, $lt: end },
      },
    },
    { $group: { _id: "$category", total: { $sum: "$amount" } } },
    { $project: { category: "$_id", total: 1, _id: 0 } },
  ]);
};

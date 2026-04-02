import api from "./api";
import { Transaction } from "../types";

export const fetchTransactions = (page = 1, limit = 20) =>
  api
    .get<{ data: Transaction[] }>("/transactions", { params: { page, limit } })
    .then((r) => r.data.data);

export const createTransaction = (payload: Partial<Transaction>) =>
  api.post("/transactions", payload).then((r) => r.data.data);

export const updateTransaction = (id: string, payload: Partial<Transaction>) =>
  api.put(`/transactions/${id}`, payload).then((r) => r.data.data);

export const deleteTransaction = (id: string) =>
  api.delete(`/transactions/${id}`).then((r) => r.data);

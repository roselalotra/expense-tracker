import api from "./api";
import { Budget } from "../types";

export const fetchBudgets = () =>
  api.get<{ data: Budget[] }>("/budgets").then((r) => r.data.data);
export const createBudget = (payload: Partial<Budget>) =>
  api.post("/budgets", payload).then((r) => r.data.data);
export const updateBudget = (id: string, payload: Partial<Budget>) =>
  api.put(`/budgets/${id}`, payload).then((r) => r.data.data);
export const deleteBudget = (id: string) =>
  api.delete(`/budgets/${id}`).then((r) => r.data);

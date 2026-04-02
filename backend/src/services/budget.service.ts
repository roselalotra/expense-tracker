import {
  createBudget,
  deleteBudget,
  getBudgetByCategory,
  getBudgetsForUser,
  updateBudget,
} from "../repositories/budget.repository";

export const addBudget = async (
  userId: string,
  category: string,
  limit: number,
) => {
  const existing = await getBudgetByCategory(userId, category);
  if (existing)
    throw { status: 400, message: "Budget already exists for category" };
  return createBudget({ user: userId, category, limit });
};

export const listBudgets = (userId: string) => getBudgetsForUser(userId);

export const changeBudget = async (
  id: string,
  userId: string,
  payload: any,
) => {
  const existing = await getBudgetByCategory(userId, payload.category);
  if (existing && existing._id.toString() !== id)
    throw { status: 400, message: "Budget already exists for category" };
  const budget = await updateBudget(id, payload);
  if (!budget) throw { status: 404, message: "Budget not found" };
  return budget;
};

export const removeBudget = async (id: string, userId: string) => {
  const budget = await updateBudget(id, {} as any);
  if (!budget) throw { status: 404, message: "Budget not found" };
  return deleteBudget(id);
};

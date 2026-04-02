import Budget, { IBudget } from "../models/Budget";

export const createBudget = (payload: Partial<IBudget>) =>
  new Budget(payload).save();
export const getBudgetsForUser = (userId: string) =>
  Budget.find({ user: userId }).sort({ category: 1 });
export const getBudgetByCategory = (userId: string, category: string) =>
  Budget.findOne({ user: userId, category });
export const updateBudget = (id: string, payload: Partial<IBudget>) =>
  Budget.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
export const deleteBudget = (id: string) => Budget.findByIdAndDelete(id);

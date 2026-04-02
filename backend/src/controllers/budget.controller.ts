import { Request, Response, NextFunction } from "express";
import * as budgetService from "../services/budget.service";

export const create = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const data = await budgetService.addBudget(
      (req as any).user?.id,
      req.body.category,
      req.body.limit,
    );
    return res.status(201).json({ success: true, data });
  } catch (err: any) {
    next(err);
  }
};

export const getAll = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const data = await budgetService.listBudgets((req as any).user?.id);
    return res.json({ success: true, data });
  } catch (err: any) {
    next(err);
  }
};

export const update = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const data = await budgetService.changeBudget(
      req.params.id,
      (req as any).user?.id,
      req.body,
    );
    return res.json({ success: true, data });
  } catch (err: any) {
    next(err);
  }
};

export const remove = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    await budgetService.removeBudget(req.params.id, (req as any).user?.id);
    return res.json({ success: true, message: "Budget deleted" });
  } catch (err: any) {
    next(err);
  }
};

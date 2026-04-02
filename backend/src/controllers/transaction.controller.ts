import { Request, Response, NextFunction } from "express";
import * as transactionService from "../services/transaction.service";

export const create = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const data = await transactionService.addTransaction(
      (req as any).user?.id,
      req.body,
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
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;
    const data = await transactionService.listTransactions(
      (req as any).user?.id,
      page,
      limit,
    );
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
    const data = await transactionService.editTransaction(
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
    await transactionService.removeTransaction(
      req.params.id,
      (req as any).user?.id,
    );
    return res.json({ success: true, message: "Transaction deleted" });
  } catch (err: any) {
    next(err);
  }
};

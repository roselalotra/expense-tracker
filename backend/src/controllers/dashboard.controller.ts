import { Request, Response, NextFunction } from "express";
import * as dashboardService from "../services/dashboard.service";

export const getStats = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const month = Number(req.query.month);
    const year = Number(req.query.year);
    const now = new Date();
    const data = await dashboardService.getDashboardData(
      (req as any).user?.id,
      isNaN(month) ? now.getMonth() : month,
      isNaN(year) ? now.getFullYear() : year,
    );
    return res.json({ success: true, data });
  } catch (err: any) {
    next(err);
  }
};

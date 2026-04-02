import { Request, Response, NextFunction } from "express";
import * as userService from "../services/user.service";

export const getProfile = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await userService.getProfile((req as any).user?.id);
    return res.json({ success: true, data: user });
  } catch (err: any) {
    next(err);
  }
};

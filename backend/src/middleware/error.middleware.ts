import { Request, Response, NextFunction } from "express";

const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const status = err?.status || 500;
  const message = err?.message || "Internal Server Error";
  const details = err?.errors;
  return res
    .status(status)
    .json({ success: false, error: { status, message, details } });
};

export default errorHandler;

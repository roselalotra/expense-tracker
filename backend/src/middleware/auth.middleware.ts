import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { config } from "../config";

interface IToken {
  id: string;
  iat: number;
  exp: number;
}

const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer "))
    return res
      .status(401)
      .json({
        success: false,
        error: { status: 401, message: "Unauthorized" },
      });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, config.jwtSecret) as IToken;
    (req as any).user = { id: decoded.id };
    return next();
  } catch {
    return res
      .status(401)
      .json({
        success: false,
        error: { status: 401, message: "Invalid token" },
      });
  }
};

export default authMiddleware;

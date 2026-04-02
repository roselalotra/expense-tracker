import { Router } from "express";
import { getStats } from "../controllers/dashboard.controller";
import authMiddleware from "../middleware/auth.middleware";

const router = Router();
router.use(authMiddleware);
router.get("/", getStats);

export default router;

import { Router } from "express";
import { body, param } from "express-validator";
import * as budgetController from "../controllers/budget.controller";
import authMiddleware from "../middleware/auth.middleware";
import validationMiddleware from "../middleware/validation.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", budgetController.getAll);
router.post(
  "/",
  [
    body("category").notEmpty(),
    body("limit")
      .isNumeric()
      .custom((v) => v > 0),
  ],
  validationMiddleware,
  budgetController.create,
);
router.put(
  "/:id",
  [param("id").isMongoId()],
  validationMiddleware,
  budgetController.update,
);
router.delete(
  "/:id",
  [param("id").isMongoId()],
  validationMiddleware,
  budgetController.remove,
);

export default router;

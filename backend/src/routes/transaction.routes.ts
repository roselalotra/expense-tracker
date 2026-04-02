import { Router } from "express";
import { body, param } from "express-validator";
import * as transactionController from "../controllers/transaction.controller";
import authMiddleware from "../middleware/auth.middleware";
import validationMiddleware from "../middleware/validation.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", transactionController.getAll);
router.post(
  "/",
  [
    body("type").isIn(["income", "expense"]),
    body("amount")
      .isNumeric()
      .custom((v) => v > 0),
    body("date").isISO8601(),
    body("category").if(body("type").equals("expense")).notEmpty(),
  ],
  validationMiddleware,
  transactionController.create,
);
router.put(
  "/:id",
  [param("id").isMongoId()],
  validationMiddleware,
  transactionController.update,
);
router.delete(
  "/:id",
  [param("id").isMongoId()],
  validationMiddleware,
  transactionController.remove,
);

export default router;

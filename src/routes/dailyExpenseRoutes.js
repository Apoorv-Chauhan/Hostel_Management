import express from "express";
import {
  addDailyExpense,
  getAllDailyExpenses,
  updateDailyExpense,
  deleteDailyExpense,
} from "../controllers/dailyExpense/dailyExpenseControllers.js";
import protect from "../utils/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/add", addDailyExpense);
router.get("/", getAllDailyExpenses);
router.put("/:id", updateDailyExpense);
router.delete("/:id", deleteDailyExpense);

export { router as dailyExpenseRoutes };

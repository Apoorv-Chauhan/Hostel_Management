import express from "express";
import {
  addDailyExpense,
  getAllDailyExpenses,
  updateDailyExpense,
  deleteDailyExpense,
} from "../controllers/dailyExpense/dailyExpenseControllers.js";
import protect from "../utils/authMiddleware.js";

const router = express.Router();

router.post("/add", protect, addDailyExpense);
router.get("/", getAllDailyExpenses);
router.put("/:id", protect, updateDailyExpense);
router.delete("/:id", protect, deleteDailyExpense);

export { router as dailyExpenseRoutes };

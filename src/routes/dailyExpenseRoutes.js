import express from "express";
import { default as addDailyExpense } from "../controllers/dailyExpense/addDailyExpense.js";
import { default as getAllDailyExpenses } from "../controllers/dailyExpense/getAllDailyExpenses.js";
import { default as updateDailyExpense } from "../controllers/dailyExpense/updateDailyExpense.js";
import { default as deleteDailyExpense } from "../controllers/dailyExpense/deleteDailyExpense.js";
import protect from "../utils/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/add", addDailyExpense);
router.get("/", getAllDailyExpenses);
router.put("/:id", updateDailyExpense);
router.delete("/:id", deleteDailyExpense);

export { router as dailyExpenseRoutes };

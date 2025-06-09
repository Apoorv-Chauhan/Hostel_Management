import express from "express";
import { default as addDailyExpense } from "../controllers/finance&Utilities/dailyExpense/addDailyExpense.js";
import { default as getAllDailyExpenses } from "../controllers/finance&Utilities/dailyExpense/getAllDailyExpenses.js";
import { default as updateDailyExpense } from "../controllers/finance&Utilities/dailyExpense/updateDailyExpense.js";
import { default as deleteDailyExpense } from "../controllers/finance&Utilities/dailyExpense/deleteDailyExpense.js";
import protect from "../utils/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/add", addDailyExpense);
router.get("/", getAllDailyExpenses);
router.put("/update/:id", updateDailyExpense);
router.delete("/:id", deleteDailyExpense);

export { router as dailyExpenseRoutes };

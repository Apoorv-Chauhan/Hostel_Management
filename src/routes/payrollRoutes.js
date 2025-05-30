import {
  addPayroll,
  getAllPayrolls,
  updatePayroll,
  deletePayroll,
} from "../controllers/payrollManagement/payrollController.js";

import express from "express";
import protect from "../utils/authMiddleware.js";

const router = express.Router();

router.post("/add", protect, addPayroll);
router.get("/", getAllPayrolls);
router.put("/:id", protect, updatePayroll);
router.delete("/:id", protect, deletePayroll);

export { router as payrollRoutes };

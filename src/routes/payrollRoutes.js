import {
  addPayroll,
  getAllPayrolls,
  updatePayroll,
  deletePayroll,
} from "../controllers/payrollManagement/payrollController.js";

import express from "express";
import protect from "../utils/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/add", addPayroll);
router.get("/", getAllPayrolls);
router.put("/:id", updatePayroll);
router.delete("/:id", deletePayroll);

export { router as payrollRoutes };

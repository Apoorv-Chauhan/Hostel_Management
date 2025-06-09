import express from "express";
import { default as addPayroll } from "../controllers/finance&Utilities/payrollManagement/addPayroll.js";
import { default as getAllPayrolls } from "../controllers/finance&Utilities/payrollManagement/getAllPayrolls.js";
import { default as updatePayroll } from "../controllers/finance&Utilities/payrollManagement/updatePayroll.js";
import { default as deletePayroll } from "../controllers/finance&Utilities/payrollManagement/deletePayroll.js";
import protect from "../utils/authMiddleware.js"; 

const router = express.Router();

router.use(protect); 

router.post("/add", addPayroll);
router.get("/all", getAllPayrolls);
router.put("/update/:id", updatePayroll);
router.delete("/delete/:id", deletePayroll);

export { router as payrollRoutes };



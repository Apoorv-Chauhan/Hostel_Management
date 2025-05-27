import express from "express";
import updateEmployee from "../controllers/employee/updateEmployee.js";

const router = express.Router();

router.put("/employee/:id", updateEmployee);

export default router;

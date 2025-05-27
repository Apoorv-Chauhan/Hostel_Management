import express from "express";
import deleteEmployee from "../controllers/employee/deleteEmployee.js";

const router = express.Router();

router.delete("/employee/:id", deleteEmployee);

export default router;

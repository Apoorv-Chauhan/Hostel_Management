import express from "express";
import getAllEmployees from "../controllers/employee/getAllEmployees.js";

const router = express.Router();

router.get("/employees", getAllEmployees);

export default router;

import express from "express";
import createemployee from "../controllers/userController/employee/createemployee.js";
import updateEmployee from "../controllers/userController/employee/updateEmployee.js";
import deleteEmployee from "../controllers/userController/employee/deleteemployee.js";
import getAllEmployees from "../controllers/userController/employee/getAllEmployees.js";

const router = express.Router();
router.post("/createemployee", createemployee);
router.put("/updateemployee/:id", updateEmployee);
router.delete("/deleteemployee/:id", deleteEmployee);
router.get("/getallemployees", getAllEmployees);

export default router;

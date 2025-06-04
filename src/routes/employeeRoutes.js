import express from "express";
import protect from "../utils/authMiddleware.js";
import createemployee from "../controllers/employee/createemployee.js";
import updateEmployee from "../controllers/employee/updateEmployee.js";
import deleteEmployee from "../controllers/employee/deleteEmployee.js";
import getAllEmployees from "../controllers/employee/getAllEmployees.js";

const employeeRouter = express.Router();
employeeRouter.use(protect);
employeeRouter.post("/createemployee", createemployee);
employeeRouter.put("/updateemployee/:id", updateEmployee);
employeeRouter.delete("/deleteemployee/:id", deleteEmployee);
employeeRouter.get("/getallemployees", getAllEmployees);

export default employeeRouter;

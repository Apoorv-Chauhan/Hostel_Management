import express from "express";
import protect from "../utils/authMiddleware.js";
import createemployee from "../controllers/User&Roles/createemployee.js";
import updateEmployee from "../controllers/User&Roles/updateEmployee.js";
import deleteEmployee from "../controllers/User&Roles/deleteEmployee.js";
import getAllEmployees from "../controllers/User&Roles/getAllEmployees.js";

const employeeRouter = express.Router();
employeeRouter.use(protect);
employeeRouter.post("/createemployee", createemployee);
employeeRouter.put("/updateemployee/:id", updateEmployee);
employeeRouter.delete("/deleteemployee/:id", deleteEmployee);
employeeRouter.get("/getallemployees", getAllEmployees);

export default employeeRouter;

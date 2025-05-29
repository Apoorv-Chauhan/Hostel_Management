import express from "express";
import createemployee from "../controllers/userController/employee/createemployee.js";
import updateEmployee from "../controllers/userController/employee/updateemployee.js";
import deleteEmployee from "../controllers/userController/employee/deleteemployee.js";
import getAllEmployees from "../controllers/userController/employee/getAllEmployees.js";

const employeeRouter = express.Router();
employeeRouter.post("/createemployee", createemployee);
employeeRouter.put("/updateemployee/:id", updateEmployee);
employeeRouter.delete("/deleteemployee/:id", deleteEmployee);
employeeRouter.get("/getallemployees", getAllEmployees);

export default employeeRouter;

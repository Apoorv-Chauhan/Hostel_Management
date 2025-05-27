import express from "express";
import createemployee from "../controllers/userController/employee/createemployee.js";
import register from "../controllers/Register/RegisterForm.js";
import getalluser from "../controllers/Register/GetAllUser.js";
import updateuser from "../controllers/Register/UpdateUser.js";
import deleteuser from "../controllers/Register/DeleteUser.js";



const registerroute = express.Router();


registerroute.post("/createemployee", createemployee);
registerroute.post("/register",register);
registerroute.get("/getalluser",getalluser);
registerroute.put("/update/:id",updateuser);
registerroute.delete("/delete/:id",deleteuser);

export default registerroute;
import express from "express";
import protect from "../utils/authMiddleware.js";
import createemployee from "../controllers/employee/createemployee.js";
import register from "../controllers/Register/RegisterForm.js";
import getalluser from "../controllers/Register/GetAllUser.js";
import updateuser from "../controllers/Register/UpdateUser.js";
import deleteuser from "../controllers/Register/DeleteUser.js";



const registerroute = express.Router();


registerroute.post("/register",protect,register);
registerroute.get("/getalluser",protect,getalluser);
registerroute.put("/update/:id",protect,updateuser);
registerroute.delete("/delete/:id",protect,deleteuser);

export default registerroute;
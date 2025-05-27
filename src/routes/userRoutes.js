import express from "express";

import createemployee from "../controllers/userController/employee/createemployee.js";

import updateEmployee from "../controllers/userController/employee/updateemployee.js";
import deleteEmployee from "../controllers/userController/employee/deleteemployee.js";
import getAllEmployees from "../controllers/userController/employee/getAllEmployees.js";

import SignUp from "../controllers/userController/Signup.js";
import register from "../controllers/Register/RegisterForm.js";
import getalluser from "../controllers/Register/GetAllUser.js";

import login from "../controllers/userController/Login.js";
import updateuser from "../controllers/Register/UpdateUser.js";
import deleteuser from "../controllers/Register/DeleteUser.js";
import verifyEmail from "../controllers/userController/VerifyEmail.js";

import {
  forgotPassword,
  resetPassword,
} from "../controllers/userController/ForgotPassword.js";
import logout from "../controllers/userController/Logout.js";
import { refreshAccessToken } from "../controllers/userController/refereshAccessToken.js";

const router = express.Router();

// Define routes

router.post("/createemployee", createemployee);
router.post("/register",register);
router.get("/getalluser",getalluser);
router.put("/update/:id",updateuser);
router.delete("/delete/:id",deleteuser);
router.post("/signup", SignUp );

router.post("/login", login);
router.post("/logout", logout);
router.get("/verify-email", verifyEmail);
router.put("/updateemployee/:id", updateEmployee);
router.delete("/deleteemployee/:id", deleteEmployee);
router.get("/getallemployees", getAllEmployees);


router.post("/forgot-password", forgotPassword);
router.put("/reset-password/:token", resetPassword);
router.post("/refreshAccessToken", refreshAccessToken)

export default router;

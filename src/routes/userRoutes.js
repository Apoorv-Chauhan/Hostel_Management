import express from "express";
// import signup from "../controllers/userController/Signup.js";
import SignUp from "../controllers/userController/Signup.js";
import login from "../controllers/userController/Login.js";
import verifyEmail from "../controllers/userController/VerifyEmail.js";
import {
  forgotPassword,
  resetPassword,
} from "../controllers/userController/ForgotPassword.js";
import logout from "../controllers/userController/Logout.js";
import { refreshAccessToken } from "../controllers/userController/refereshAccessToken.js";

const router = express.Router();

// Define routes
router.post("/register",SignUp );
// router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.get("/verify-email", verifyEmail);


router.post("/forgot-password", forgotPassword);
router.put("/reset-password/:token", resetPassword);
router.post("/refreshAccessToken", refreshAccessToken)

export default router;

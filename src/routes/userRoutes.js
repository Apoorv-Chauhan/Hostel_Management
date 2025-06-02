import express from "express";
import SignUp from "../controllers/userController/Signup.js";

import login from "../controllers/userController/Login.js";
import logout from "../controllers/userController/Logout.js";
import { refreshAccessToken } from "../controllers/userController/refereshAccessToken.js";

const router = express.Router();


router.post("/signup", SignUp );

router.post("/login", login);
router.post("/logout", logout);
router.post("/refreshAccessToken", refreshAccessToken)

export default router;

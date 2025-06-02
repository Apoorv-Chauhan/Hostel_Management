import express from "express";
import protect from "../utils/authMiddleware.js"
import { getBirthDay } from "../controllers/remainder/remainder.js";
import getDashboard from "../controllers/dashBoard/dashboard.js";


const RemainderRouter = express.Router();

RemainderRouter .get("/getbirthday",protect,getBirthDay);
RemainderRouter .get("/getDashboard",protect,getDashboard);

export default RemainderRouter ;
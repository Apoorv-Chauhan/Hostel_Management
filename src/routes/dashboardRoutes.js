import express from "express";
import protect from "../utils/authMiddleware.js"
import getDashboard from "../controllers/dashBoard/dashboard.js";


const dashRouter = express.Router();

dashRouter.get("/",protect,getDashboard);

export default dashRouter;
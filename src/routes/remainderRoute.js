import express from "express";
import protect from "../utils/authMiddleware.js"
import getBirthDay from "../controllers/Remainder/remainder.js";


const RemainderRouter = express.Router();

RemainderRouter .get("/getbirthday",getBirthDay);


export default RemainderRouter ;
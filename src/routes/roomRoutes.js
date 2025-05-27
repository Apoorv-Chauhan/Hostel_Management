import express from "express"
import createRoom from "../controllers/roomController/CreateRoom.js";

const router = express.Router();

// Routes for Room
router.post("/createRoom", createRoom); 

export default router;

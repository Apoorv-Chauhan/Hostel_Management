import express from "express"
import createRoom from "../controllers/roomController/CreateRoom.js";
import updateRoom from "../controllers/roomController/updateRoom.js";
import deleteRoom from "../controllers/roomController/deleteRoom.js";

const router = express.Router();

// Routes for Room
router.post("/createRoom", createRoom);
router.put("/updateRoom/:id", updateRoom);
router.delete("/deleteRoom/:id", deleteRoom); 

export default router;

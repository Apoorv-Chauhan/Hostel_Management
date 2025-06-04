import express from "express"
import createRoom from "../controllers/roomController/CreateRoom.js";
import updateRoom from "../controllers/roomController/updateRoom.js";
import deleteRoom from "../controllers/roomController/deleteRoom.js";
import protect from "../utils/authMiddleware.js";
import getallRoom from "../controllers/roomController/getallRoom.js";

const roomRouter = express.Router();

// Routes for Room
roomRouter.get("/",protect,getallRoom);
roomRouter.post("/createRoom",protect, createRoom);
roomRouter.put("/updateRoom/:id",protect, updateRoom);
roomRouter.delete("/deleteRoom/:id",protect, deleteRoom); 

export default roomRouter;

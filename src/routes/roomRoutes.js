import express from "express"
import createRoom from "../controllers/roomsandresidents/CreateRoom.js";
import updateRoom from "../controllers/roomsandresidents/updateRoom.js";
import deleteRoom from "../controllers/roomsandresidents/deleteRoom.js";
import protect from "../utils/authMiddleware.js";
import getallRoom from "../controllers/roomsandresidents/getallRoom.js";

const roomRouter = express.Router();

// Routes for Room
roomRouter.get("/getrooms",protect,getallRoom);
roomRouter.post("/createRoom",protect, createRoom);
roomRouter.put("/updateRoom/:id",protect, updateRoom);
roomRouter.delete("/deleteRoom/:id",protect, deleteRoom); 

export default roomRouter;

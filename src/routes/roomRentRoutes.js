import express from "express";
import protect from "../utils/authMiddleware.js"
import createRoomsRent from "../controllers/payemetManagement/createroomRent.js";
import getalluserRent from "../controllers/payemetManagement/getallRoomRent.js";
import updateRoomsRent from "../controllers/payemetManagement/updateRoomRent.js";
import deleteRoomsRent from "../controllers/payemetManagement/deleteRoomRent.js";

const RoomrentRouter = express.Router();

// RoomRouter.get("/getMenu",protect,createRoomsRent);
RoomrentRouter.get("/getusersroomrent",protect,getalluserRent);
RoomrentRouter.post("/createroomrent",protect,createRoomsRent);
RoomrentRouter.put("/updateroomrent/:id",protect,updateRoomsRent);
RoomrentRouter.delete("/deleteroomrent/:id",protect,deleteRoomsRent)


export default RoomrentRouter;
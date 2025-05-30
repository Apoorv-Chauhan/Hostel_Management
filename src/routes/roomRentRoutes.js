import express from "express";
import protect from "../utils/authMiddleware.js"
import createRoomsRent from "../controllers/payemetManagement/createroomRent.js";
import getalluserRent from "../controllers/payemetManagement/getallRoomRent.js";
import updateRoomsRent from "../controllers/payemetManagement/updateRoomRent.js";
import deleteRoomsRent from "../controllers/payemetManagement/deleteRoomRent.js";

const RoomRouter = express.Router();

// RoomRouter.get("/getMenu",protect,createRoomsRent);
RoomRouter.get("/getusersroomrent",protect,getalluserRent);
RoomRouter.post("/createroomrent",protect,createRoomsRent);
RoomRouter.put("/updateroomrent/:id",protect,updateRoomsRent);
RoomRouter.delete("/deleteroomrent/:id",protect,deleteRoomsRent)


export default RoomRouter;
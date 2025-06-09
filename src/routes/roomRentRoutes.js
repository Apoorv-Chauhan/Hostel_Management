import express from "express";
import protect from "../utils/authMiddleware.js"
import createRoomsRent from "../controllers/finance&Utilities/payementManagement/roomRent/createroomRent.js";
import getalluserRent from "../controllers/finance&Utilities/payementManagement/roomRent/getallRoomRent.js";
import updateRoomsRent from "../controllers/finance&Utilities/payementManagement/roomRent/updateRoomRent.js";
import deleteRoomsRent from "../controllers/finance&Utilities/payementManagement/roomRent/deleteRoomRent.js";

const RoomrentRouter = express.Router();

// RoomRouter.get("/getMenu",protect,createRoomsRent);
RoomrentRouter.get("/getusersroomrent",protect,getalluserRent);
RoomrentRouter.post("/createroomrent",protect,createRoomsRent);
RoomrentRouter.put("/updateroomrent/:id",protect,updateRoomsRent);
RoomrentRouter.delete("/deleteroomrent/:id",protect,deleteRoomsRent)


export default RoomrentRouter;
import express from "express";
import protect from "../utils/authMiddleware.js"
import createMenu from "../controllers/FoodMenu/CreateMenu.js";
import updateMenu from "../controllers/FoodMenu/UpdateItem.js";
import getMenu from "../controllers/FoodMenu/GetAllData.js";
import deleteMenu from "../controllers/FoodMenu/DeleteMenu.js";



const foodMenuRouter = express.Router();

foodMenuRouter.get("/getMenu",protect,getMenu);
foodMenuRouter.post("/createMenu",protect,createMenu);
foodMenuRouter.put("/updateMenu",protect,updateMenu);
foodMenuRouter.delete("/deletemenu/:id",protect,deleteMenu);





export default foodMenuRouter;
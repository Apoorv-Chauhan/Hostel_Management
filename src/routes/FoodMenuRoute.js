import express from "express";
import protect from "../utils/authMiddleware.js"
import createMenu from "../controllers/food&Kitchen/kitchenMenu/CreateMenu.js";
import updateMenu from "../controllers/food&Kitchen/kitchenMenu/UpdateItem.js";
import getMenu from "../controllers/food&Kitchen/kitchenMenu/GetAllData.js";
import deleteMenu from "../controllers/food&Kitchen/kitchenMenu/DeleteMenu.js";



const foodMenuRouter = express.Router();

foodMenuRouter.get("/getMenu",protect,getMenu);
foodMenuRouter.post("/createMenu",protect,createMenu);
foodMenuRouter.put("/updateMenu",protect,updateMenu);
foodMenuRouter.delete("/deletemenu/:id",protect,deleteMenu);





export default foodMenuRouter;
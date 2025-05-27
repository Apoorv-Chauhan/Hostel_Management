import express from "express";
import protect from "../utils/authMiddleware.js"
import createMenu from "../controllers/Food&Kitchen/FoodMenu/CreateMenu.js";
import updateMenu from "../controllers/Food&Kitchen/FoodMenu/UpdateItem.js";
import getMenu from "../controllers/Food&Kitchen/FoodMenu/GetAllData.js";
import deleteMenu from "../controllers/Food&Kitchen/FoodMenu/DeleteMenu.js";



const foodMenuRouter = express.Router();
foodMenuRouter.get("/getMenu",getMenu);
foodMenuRouter.post("/createMenu",createMenu);
foodMenuRouter.put("/updateMenu",updateMenu);
foodMenuRouter.delete("/deletemenu/:id",deleteMenu);





export default foodMenuRouter;
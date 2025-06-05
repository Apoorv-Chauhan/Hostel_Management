import express from "express";
import addItem from "../controllers/food&Kitchen/kitchenExpenses/addItem.js";
import {getAllItems} from "../controllers/food&Kitchen/kitchenExpenses/getAllItems.js";
import updateItem from "../controllers/food&Kitchen/kitchenExpenses/updateItem.js";
import deleteItem from "../controllers/food&Kitchen/kitchenExpenses/deleteItem.js";
import protect from "../utils/authMiddleware.js";

const router = express.Router();
router.use(protect);
router.post("/additem", addItem);
router.get("/getallitems", getAllItems);
router.put("/updateitem/:id", updateItem);
router.delete("/deleteitem/:id", deleteItem);


export default router;

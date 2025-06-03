import express from "express";
import addItem from "../controllers/expenses/addItem.js";
import {getAllItems} from "../controllers/expenses/getAllItems.js";
import updateItem from "../controllers/expenses/updateItem.js";
import deleteItem from "../controllers/expenses/deleteItem.js";
import protect from "../utils/authMiddleware.js";

const router = express.Router();
router.use(protect);
router.post("/additem", addItem);
router.get("/getallitems", getAllItems);
router.put("/updateitem/:id", updateItem);
router.delete("/deleteitem/:id", deleteItem);


export default router;

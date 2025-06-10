import express from "express";

import protect from "../utils/authMiddleware.js";

import addItem from "../controllers/StoreRoomExpenses/addItem.js";
import getAllItems from "../controllers/StoreRoomExpenses/getAllItems.js";
import updateItem from "../controllers/StoreRoomExpenses/updateItem.js";
import deleteItem from "../controllers/StoreRoomExpenses/deleteItem.js";

const router = express.Router();

router.use(protect);

router.post("/add", addItem);
router.get("/", getAllItems);
router.put("/update/:id", updateItem);
router.delete("/:id", deleteItem);

export { router as storeRoomExpenseRoutes };

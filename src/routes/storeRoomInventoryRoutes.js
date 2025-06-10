import express from "express";

import protect from "../utils/authMiddleware.js";
import addItem from "../controllers/StoreRoomInventory/addItem.js";
import getAllItems from "../controllers/StoreRoomInventory/getAllItems.js";
import updateItem from "../controllers/StoreRoomInventory/updateItem.js";
import deleteItem from "../controllers/StoreRoomInventory/deleteItem.js";
import getItemsHistory from "../controllers/StoreRoomInventory/getItemsHistory.js";

const router = express.Router();

router.use(protect);

router.post("/add", addItem);
router.get("/", getAllItems);
router.put("/update/:id", updateItem);
router.delete("/:id", deleteItem);

router.get("/get_item_history", getItemsHistory);

export { router as storeRoomInventoryRoutes };

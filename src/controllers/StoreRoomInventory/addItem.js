import { StoreRoomInventory } from "../../models/StoreRoomInventory.js";
import { StoreRoomHistory } from "../../models/StoreRoomHistory.js";

const addItem = async (req, res) => {
  try {
    const { branchName } = req.user;
    if (
      req.user.role.toLowerCase().trim() !== "admin" &&
      req.user.role.toLowerCase().trim() !== "storeman"
    ) {
      return res.status(403).json({
        success: false,
        message: "Only Admin and Storeman can add Item",
      });
    }

    const { date, itemName, used } = req.body;

    if (!date?.trim() || !itemName?.trim() || !used || !branchName?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please fill all the required fields",
      });
    }

    const storeRoomHistory = await StoreRoomHistory.findOne({
      itemName: itemName,
    });
    if (!storeRoomHistory) {
      return res.status(400).json({
        success: false,
        message: "Item not found in history",
      });
    }

    const totalQuantity = storeRoomHistory.quantity;
    const balance = totalQuantity - used;

    if (balance < 0) {
      return res.status(400).json({
        success: false,
        message: "Insufficient quantity",
      });
    }

    const result = await StoreRoomInventory.create({
      date,
      itemName,
      quantity: totalQuantity,
      used,
      balance,
      branchName: branchName,
    });

    if (!result) {
      return res.status(400).json({
        success: false,
        message: "Item not added",
      });
    }

    //save updated history quantity

    storeRoomHistory.quantity = balance;
    await storeRoomHistory.save();

    res.status(200).json({
      success: true,
      message: "Item added successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export default addItem;

import { StoreRoomExpense } from "../../models/StoreRoomExpense.js";
import { StoreRoomHistory } from "../../models/StoreRoomHistory.js";

const addItem = async (req, res) => {
  try {
    if (
      req.user.role.toLowerCase().trim() !== "admin" &&
      req.user.role.toLowerCase().trim() !== "storeman"
    ) {
      return res.status(403).json({
        success: false,
        message: "Only Admin and Storeman can add Item",
      });
    }

    const { date, itemName, quantity, pricePerUnit, price } = req.body;

    if (
      !date?.trim() ||
      !itemName?.trim() ||
      !quantity ||
      !pricePerUnit ||
      !price
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all the required fields",
      });
    }

    if (quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: "Quantity should be greater than 0",
      });
    }

    const result = await StoreRoomExpense.create({
      date,
      itemName: itemName.toLowerCase().trim(),
      quantity,
      pricePerUnit,
      price,
    });

    // check for existing History

    const existingHistory = await StoreRoomHistory.findOne({
      itemName: itemName,
    });
    if (!existingHistory) {
      const createHistory = await StoreRoomHistory.create({
        itemName,
        quantity,
        pricePerUnit,
      });
      if (!createHistory) {
        return res.status(400).json({
          success: false,
          message: "Item not added to history",
        });
      }
    } else {
      existingHistory.quantity += quantity;
      const addToHistory = await existingHistory.save();
      if (!addToHistory) {
        return res.status(400).json({
          success: false,
          message: "Item new quantity not added to history",
        });
      }
    }

    if (!result) {
      return res.status(400).json({
        success: false,
        message: "Item not added",
      });
    }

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

import { StoreRoomExpense } from "../../models/StoreRoomExpense.js";
import { StoreRoomHistory } from "../../models/StoreRoomHistory.js";

const updateItem = async (req, res) => {
  try {
    if (
      req.user.role.toLowerCase().trim() !== "admin" &&
      req.user.role.toLowerCase().trim() !== "storeman"
    ) {
      return res.status(403).json({
        success: false,
        message: "Only Admin and Storeman can update Item",
      });
    }

    const { id } = req.params;
    const updateData = req.body;

    if (!updateData || !id) {
      return res.status(400).json({
        success: false,
        message: "Invalid request or Item id",
      });
    }

    if (updateData?.quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be greater than 0",
      });
    }

    // get item before update
    const getItem = await StoreRoomExpense.findById(id);
    if (!getItem) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    const update = await StoreRoomExpense.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true }
    );

    if (!update) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    //update from storeRoom
    const storeroom = await StoreRoomHistory.findOne({
      fileName: update.fileName,
    });

    if (!storeroom) {
      return res.status(404).json({
        success: false,
        message: "Item not found in Storeroom",
      });
    }

    storeroom.quantity =
      storeroom.quantity + update.quantity - getItem.quantity;
    await storeroom.save();

    res.status(200).json({
      success: true,
      message: "Item updated successfully",
      data: update,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export default updateItem;

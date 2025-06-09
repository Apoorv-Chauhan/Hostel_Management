import { StoreRoomInventory } from "../../models/StoreRoomInventory.js";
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

    if (!updateData && !id) {
      return res.status(400).json({
        success: false,
        message: "Invalid request or Item id",
      });
    }

    // get prev quantity
    const getItem = await StoreRoomInventory.findById(id);
    if (!getItem) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    // get history
    const history = await StoreRoomHistory.findOne({
      itemName: updateData.itemName,
    });
    if (!history) {
      return res.status(400).json({
        success: false,
        message: "item not found in History not found",
      });
    }

    let newTotalQuantity = history.quantity + getItem.used;

    const balance = newTotalQuantity - updateData.used;
    //console.log(history.quantity + " " + getItem.used + " " + updateData.used);
    if (balance < 0) {
      return res.status(400).json({
        success: false,
        message: "Insufficient quantity",
      });
    }

    updateData.balance = balance;
    updateData.quantity = newTotalQuantity;

    const update = await StoreRoomInventory.findByIdAndUpdate(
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

    //update history quantity
    history.quantity = balance;
    await history.save();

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

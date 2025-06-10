import { StoreRoomExpense } from "../../models/StoreRoomExpense.js";
import { StoreRoomHistory } from "../../models/StoreRoomHistory.js";

const deleteItem = async (req, res) => {
  try {
    if (
      req.user.role.toLowerCase().trim() !== "admin" &&
      req.user.role.toLowerCase().trim() !== "storeman"
    ) {
      return res.status(403).json({
        success: false,
        message: "Only Admin and Storeman can delete Item",
      });
    }

    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Invalid Item id",
      });
    }

    const del = await StoreRoomExpense.findByIdAndDelete(id);

    if (!del) {
      return res.status(400).json({
        success: false,
        message: "Item not found",
      });
    }

    // delete from Storeroom
    const storeroom = await StoreRoomHistory.findOne({
      fileName: del.fileName,
    });

    if (!storeroom) {
      return res.status(404).json({
        success: false,
        message: "Item not found in Storeroom",
      });
    }

    storeroom.quantity -= del.quantity;

    await storeroom.save();

    res.status(200).json({
      success: true,
      message: "Item deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export default deleteItem;

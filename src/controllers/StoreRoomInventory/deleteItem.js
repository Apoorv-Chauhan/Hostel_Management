import { StoreRoomInventory } from "../../models/StoreRoomInventory.js";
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

    const del = await StoreRoomInventory.findByIdAndDelete(id);

    if (!del) {
      return res.status(400).json({
        success: false,
        message: "Item not found",
      });
    }

    // update history quantity
    const history = await StoreRoomHistory.findOne({
      itemName: del.itemName,
    });
    if (!history) {
      return res.status(400).json({
        success: false,
        message: "item not found in History not found",
      });
    }

    history.quantity = history.quantity + del.used;
    await history.save();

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

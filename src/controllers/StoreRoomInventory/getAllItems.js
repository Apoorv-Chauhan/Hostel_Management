import { StoreRoomInventory } from "../../models/StoreRoomInventory.js";

const getAllItems = async (req, res) => {
  try {
    if (
      req.user.role.toLowerCase().trim() !== "admin" &&
      req.user.role.toLowerCase().trim() !== "storeman"
    ) {
      return res.status(403).json({
        success: false,
        message: "Only Admin and Storeman can get Items",
      });
    }

    const result = await StoreRoomInventory.find({});
    if (!result) {
      return res.status(404).json({
        success: false,
        message: "No Items found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Items retrieved successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export default getAllItems;

import Inventory from "../../../models/inventory.js";

const deleteItem = async (req, res) => {
  try {
    if (req.user.role !== "Admin" && req.user.role !== "Chef") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins or Chefs Only",
      });
    }

    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ success: false, message: "Item ID is required for deletion." });
    }

    const result = await Inventory.findByIdAndDelete(id);

    if (!result) {
      return res.status(404).json({ success: false, message: "Inventory item not found." });
    }

    res.status(200).json({ success: true, message: "Inventory item deleted successfully." });
  } catch (error) {
    if (error.name === 'CastError' && error.kind === 'ObjectId') {
      return res.status(400).json({ success: false, message: "Invalid item ID format." });
    }
    res.status(500).json({ success: false, message: "Server error." });
  }
};

export default deleteItem;

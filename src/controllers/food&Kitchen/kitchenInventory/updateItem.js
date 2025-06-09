import Inventory from "../../../models/inventory.js";

const updateItem = async (req, res) => {
  try {
    if (req.user.role !== "Admin" && req.user.role !== "Chef") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins or Chefs Only",
      });
    }

    const { id } = req.params;
    const { date, itemName, quantity, used } = req.body;

    if (!id) {
      return res.status(400).json({ success: false, message: "Item ID is required for update." });
    }

    const existingItem = await Inventory.findById(id);
    if (!existingItem) {
      return res.status(404).json({ success: false, message: "Inventory item not found." });
    }

    const updates = {};
    if (date !== undefined && date !== null && date !== "") updates.date = date;
    if (itemName !== undefined && itemName !== null && itemName !== "") updates.itemName = itemName;

    if (quantity !== undefined && quantity !== null && quantity !== "") {
      const quantityNum = Number(quantity);
      if (isNaN(quantityNum)) {
        return res.status(400).json({ success: false, message: "Quantity must be a valid number." });
      }
      updates.quantity = quantityNum;
    }

    if (used !== undefined && used !== null && used !== "") {
      const usedNum = Number(used);
      if (isNaN(usedNum)) {
        return res.status(400).json({ success: false, message: "Used must be a valid number." });
      }
      updates.used = usedNum;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ success: false, message: "No fields provided for update." });
    }

    const isSame =
      (updates.date === undefined || new Date(updates.date).toISOString() === new Date(existingItem.date).toISOString()) &&
      (updates.itemName === undefined || updates.itemName === existingItem.itemName) &&
      (updates.quantity === undefined || updates.quantity === existingItem.quantity) &&
      (updates.used === undefined || updates.used === existingItem.used);

    if (isSame) {
      return res.status(400).json({ success: false, message: "No changes detected. Item not updated." });
    }

    Object.assign(existingItem, updates);

    if ('quantity' in updates || 'used' in updates) {
      if (existingItem.used > existingItem.quantity) {
        return res.status(400).json({ success: false, message: "Used quantity cannot be greater than total quantity." });
      }
      existingItem.balance = existingItem.quantity - existingItem.used;
    }

    await existingItem.save();

    res.status(200).json({ success: true, message: "Inventory item updated successfully." });
  } catch (error) {
    console.error("Update inventory item error:", error);
    if (error.name === 'CastError' && error.kind === 'ObjectId') {
      return res.status(400).json({ success: false, message: "Invalid item ID format." });
    }
    res.status(500).json({ success: false, message: "Server error." });
  }
};

export default updateItem;

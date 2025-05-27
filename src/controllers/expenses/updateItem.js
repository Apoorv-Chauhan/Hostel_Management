import mongoose from "mongoose";
import Expense from "../../models/expenses.js";

const allowedUpdateFields = ["date", "itemName", "quantity", "pricePerUnit", "used"];

const updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { date, itemName, quantity, pricePerUnit, used } = req.body;

    if (!id) {
      return res.status(400).json({ success: false, message: "Expense ID is required for update." });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid expense ID format." });
    }

    const existingItem = await Expense.findById(id);
    if (!existingItem) {
      return res.status(404).json({ success: false, message: "Expense item not found." });
    }

    const updates = {};
    if (date !== undefined && date !== null && date !== "") updates.date = date;
    if (itemName !== undefined && itemName !== null && itemName !== "") updates.itemName = itemName;
    if (quantity !== undefined && quantity !== null && quantity !== "") updates.quantity = Number(quantity);
    if (pricePerUnit !== undefined && pricePerUnit !== null && pricePerUnit !== "") updates.pricePerUnit = Number(pricePerUnit);
    if (used !== undefined && used !== null && used !== "") updates.used = Number(used);

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ success: false, message: "No fields provided for update." });
    }

    const invalidFields = Object.keys(req.body).filter((key) => !allowedUpdateFields.includes(key));
    if (invalidFields.length > 0) {
      return res.status(400).json({ success: false, message: `Invalid update field(s): ${invalidFields.join(", ")}` });
    }

    const isSame =
      (updates.date === undefined || new Date(updates.date).toISOString() === new Date(existingItem.date).toISOString()) &&
      (updates.itemName === undefined || updates.itemName === existingItem.itemName) &&
      (updates.quantity === undefined || updates.quantity === existingItem.quantity) &&
      (updates.pricePerUnit === undefined || updates.pricePerUnit === existingItem.pricePerUnit) &&
      (updates.used === undefined || updates.used === existingItem.used);

    if (isSame) {
      return res.status(400).json({ success: false, message: "No changes detected. Expense item not updated." });
    }

    Object.assign(existingItem, updates);

    if ("quantity" in updates || "pricePerUnit" in updates || "used" in updates) {
      existingItem.price = existingItem.quantity * existingItem.pricePerUnit;
      existingItem.balance = existingItem.quantity - (existingItem.used || 0);
    }

    await existingItem.save();

    res.status(200).json({ success: true, message: "Expense item updated successfully.", data: existingItem });
  } catch (error) {
    console.error("Update expense error:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};

export default updateItem;

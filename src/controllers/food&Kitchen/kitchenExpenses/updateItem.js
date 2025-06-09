import Expense from "../../../models/expense.js";
import mongoose from "mongoose";

const updateItem = async (req, res) => {
  try {
    if (req.user.role !== "Admin" && req.user.role !== "Chef") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins or Chefs Only",
      });
    }

    const { id } = req.params;
    const { itemName, quantity, pricePerUnit } = req.body;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Valid item ID is required for update.",
      });
    }

    if (![itemName, quantity, pricePerUnit].every(
      field => field !== undefined && field !== null && field !== ""
    )) {
      return res.status(400).json({
        success: false,
        message: "All fields are required and must not be empty.",
      });
    }

    const quantityNum = Number(quantity);
    const pricePerUnitNum = Number(pricePerUnit);

    if (isNaN(quantityNum) || isNaN(pricePerUnitNum)) {
      return res.status(400).json({
        success: false,
        message: "Quantity and price per unit must be valid numbers.",
      });
    }

    const existingItem = await Expense.findById(id);
    if (!existingItem) {
      return res.status(404).json({
        success: false,
        message: "Expense item not found.",
      });
    }

    const newPrice = quantityNum * pricePerUnitNum;

    const isUnchanged =
      existingItem.itemName === itemName &&
      existingItem.quantity === quantityNum &&
      existingItem.pricePerUnit === pricePerUnitNum &&
      existingItem.price === newPrice;

    if (isUnchanged) {
      return res.status(400).json({
        success: false,
        message: "No changes detected. Please modify at least one field to update.",
      });
    }

    existingItem.itemName = itemName;
    existingItem.quantity = quantityNum;
    existingItem.pricePerUnit = pricePerUnitNum;
    existingItem.price = newPrice;

    const updatedItem = await existingItem.save();

    res.status(200).json({
      success: true,
      message: "Expense item updated successfully.",
      item: updatedItem,
    });
  } catch (error) {
    if (error.name === "CastError" && error.kind === "ObjectId") {
      return res.status(400).json({
        success: false,
        message: "Invalid item ID format.",
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error.",
    });
  }
};

export default updateItem;

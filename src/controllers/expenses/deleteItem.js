import Expense from "../../models/expense.js";
import mongoose from "mongoose";

const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ success: false, message: "Item ID is required for deletion." });
    }

    const deletedItem = await Expense.findByIdAndDelete(id);

    if (!deletedItem) {
      return res.status(404).json({ success: false, message: "Expense item not found." });
    }

    res.status(200).json({ success: true, message: "Expense item deleted successfully." });
  } catch (error) {
    if (error.name === "CastError" && error.kind === "ObjectId") {
      return res.status(400).json({ success: false, message: "Invalid item ID format." });
    }
    res.status(500).json({ success: false, message: "Server error." });
  }
};

export default deleteItem;


import Expense from "../../models/expenses.js";
import mongoose from "mongoose";

const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid item ID format." });
    }

    const deletedItem = await Expense.findByIdAndDelete(id);

    if (!deletedItem) {
      return res.status(404).json({ message: "Expense item not found or already deleted." });
    }

    res.status(200).json({ message: "Expense item deleted successfully", data: deletedItem });
  } catch (error) {
    console.error("Error deleting expense:", error);
    res.status(500).json({ message: "Server error while deleting expense" });
  }
};

export default deleteItem;

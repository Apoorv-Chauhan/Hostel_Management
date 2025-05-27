import Expense from "../../models/expenses.js";

const getAllItems = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ createdAt: -1 });
    res.status(200).json({ message: "Fetched all expense items", data: expenses });
  } catch (error) {
    console.error("Error fetching expenses:", error);
    res.status(500).json({ message: "Server error while fetching expenses" });
  }
};

export default getAllItems;

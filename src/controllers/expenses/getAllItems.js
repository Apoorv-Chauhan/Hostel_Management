import Expense from "../../models/expense.js";

const getAllItems = async (req, res) => {
  try {
    const items = await Expense.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, items });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error." });
  }
};

export default getAllItems;

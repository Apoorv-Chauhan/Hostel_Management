import Expense from "../../models/expenses.js";

const addItem = async (req, res) => {
  try {
    const { date, itemName, quantity, pricePerUnit, used } = req.body;

    if (!itemName || !quantity || !pricePerUnit || !date) {
      return res.status(400).json({ message: "All required fields must be filled." });
    }

    const expense = new Expense({
      date,
      itemName,
      quantity,
      pricePerUnit,
      used
    });

    await expense.save();

    res.status(201).json({ message: "Expense item added successfully", data: expense });
  } catch (error) {
    console.error("Error adding expense:", error);
    res.status(500).json({ message: "Server error while adding expense" });
  }
};

export default addItem;

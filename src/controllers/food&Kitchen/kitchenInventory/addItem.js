import Expense from "../../../models/expense.js";
import Inventory from "../../../models/inventory.js";


const addItem = async (req, res) => {
  try {
    if (req.user.role !== "Admin" && req.user.role !== "Chef") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins or Chefs Only",
      });
    }

    const { date, itemName, quantity, used } = req.body;

    if (![date, itemName, quantity, used].every(field => field !== undefined && field !== null && field !== "")) {
      return res.status(400).json({ success: false, message: "All fields are required." });
    }

    const quantityNum = Number(quantity);
    const usedNum = Number(used);

    if (isNaN(quantityNum) || isNaN(usedNum)) {
      return res.status(400).json({ success: false, message: "Quantity and used must be numbers." });
    }

    if (usedNum > quantityNum) {
      return res.status(400).json({ success: false, message: "Used quantity cannot exceed total quantity." });
    }

    const balance = quantityNum - usedNum;

    // 🔍 Fetch pricePerUnit from Expense collection
    const expense = await Expense.findOne({ itemName });
    console.log(expense);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: `No expense record found for item: ${itemName}`,
      });
    }


    const newItem = new Inventory({
      date,
      itemName,
      quantity: quantityNum,
      used: usedNum,
      balance,
      price:expense.price
    });

    await newItem.save();

    res.status(201).json({
      success: true,
      message: "Inventory item added successfully.",
      item: newItem,
    });
  } catch (error) {
    console.error("Add item error:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};

export default addItem;

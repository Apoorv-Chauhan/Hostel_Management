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
      return res.status(400).json({ success: false, message: "All fields are required and must not be empty." });
    }

    const quantityNum = Number(quantity);
    const usedNum = Number(used);

    if (isNaN(quantityNum) || isNaN(usedNum)) {
      return res.status(400).json({ success: false, message: "Quantity and used must be numbers." });
    }

    if (usedNum > quantityNum) {
      return res.status(400).json({ success: false, message: "Used quantity cannot be greater than total quantity." });
    }

    const balance = quantityNum - usedNum;

    const newItem = new Inventory({
      date,
      itemName,
      quantity: quantityNum,
      used: usedNum,
      balance
    });

    await newItem.save();

    res.status(201).json({ success: true, message: "Inventory item added successfully.", item: newItem });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error." });
  }
};

export default addItem;

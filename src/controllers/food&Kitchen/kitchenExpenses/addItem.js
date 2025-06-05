import Expense from "../../../models/expense.js";

const addItem = async (req, res) => {
  try {
    if (req.user.role !== "Admin" && req.user.role !== "Chef") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins or Chefs Only",
      });
    }

    const { itemName, quantity, pricePerUnit } = req.body;

    if (![itemName, quantity, pricePerUnit].every(field => field !== undefined && field !== null && field !== "")) {
      return res.status(400).json({
        success: false,
        message: "All fields are required and must not be empty."
      });
    }

    const quantityNum = Number(quantity);
    const pricePerUnitNum = Number(pricePerUnit);

    if (isNaN(quantityNum) || isNaN(pricePerUnitNum)) {
      return res.status(400).json({
        success: false,
        message: "Quantity and price per unit must be valid numbers."
      });
    }

    const newItem = new Expense({
      itemName,
      quantity: quantityNum,
      pricePerUnit: pricePerUnitNum,
    });

    await newItem.save();

    res.status(201).json({
      success: true,
      message: "Expense item added successfully.",
      item: newItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error.",
    });
  }
};

export default addItem;



import Expense from "../../../models/expense.js";

const getAllItems = async (req, res) => {
  try {
    if (req.user.role !== "Admin" && req.user.role !== "Chef") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins or Chefs Only",
      });
    }

    const items = await Expense.find().sort({ createdAt: -1 });

    res.status(200).json({ success: true, items });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error." });
  }
};

const calculateKitchenExpenses = async () => {
  try {
    const items = await Expense.find({});
    let totalExpenses = 0;

    items.forEach((item) => {
      if (item?.price) {
        totalExpenses += item.price;
      }
    });

    return totalExpenses;
  } catch (error) {
    console.error("Error in calculateKitchenExpenses:", error);
    throw new Error("Internal server error.");
  }
};

export { getAllItems, calculateKitchenExpenses };

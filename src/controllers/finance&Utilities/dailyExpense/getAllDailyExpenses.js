import { DailyExpense } from "../../../models/DailyExpense.js";

const getAllDailyExpenses = async (req, res) => {
  try {
    const { role, branchName } = req.user;

    // Check if user is Admin or Warden
    if (role !== "Admin" && role !== "Warden") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins and Wardens Only",
      });
    }

    let expenses = [];

    // Warden sees only their branch expenses
    if (role === "Warden") {
      expenses = await DailyExpense.find({ branch: branchName });
    } else {
      expenses = await DailyExpense.find();
    }

    if (expenses.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "No Daily Expenses Found" });
    }

    res.status(200).json({
      success: true,
      message: "Daily Expenses retrieved successfully",
      data: expenses,
    });
  } catch (error) {
    console.log("Error fetching Daily Expenses:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export default getAllDailyExpenses;

import { DailyExpense } from "../../../models/DailyExpense.js";

const getAllDailyExpenses = async (req, res) => {
  try {
    // check role
    if (req.user.role.toLowerCase().trim() !== "admin") {
      return res.status(403).json({
        success: "false",
        message: "only Admin can get fetch expenses",
      });
    }

    const result = await DailyExpense.find({});
    if (!result) {
      return res
        .status(400)
        .json({ success: false, message: "No Daily Expenses found" });
    }
    return res.status(200).json({
      success: true,
      message: "Daily Expenses retrieved successfully",
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export default getAllDailyExpenses;

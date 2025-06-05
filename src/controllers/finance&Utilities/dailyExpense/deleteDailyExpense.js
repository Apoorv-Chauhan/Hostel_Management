import { DailyExpense } from "../../../models/DailyExpense.js";

const deleteDailyExpense = async (req, res) => {
  try {
    // check role
    if (req.user.role !== "Admin") {
      return res.status(403).json({
        success: "false",
        message: "only Admin can delete Daily Expense",
      });
    }

    const { id } = req.params;

    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Daily Expense id" });
    }

    const del = await DailyExpense.findByIdAndDelete(id);

    if (!del) {
      return res
        .status(400)
        .json({ success: false, message: "Daily Expense not found" });
    }

    res.status(200).json({
      success: true,
      message: "Daily Expense deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export default deleteDailyExpense;

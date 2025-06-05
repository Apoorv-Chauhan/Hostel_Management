import { DailyExpense } from "../../../models/DailyExpense.js";

const updateDailyExpense = async (req, res) => {
  try {
    // check role
    if (req.user.role !== "Admin") {
      return res.status(403).json({
        success: "false",
        message: "only Admin can update Daily expense",
      });
    }

    const { id } = req.params;

    const updateData = req.body;

    if (!updateData) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid request" });
    }

    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid DailyExpense id" });
    }

    const update = await DailyExpense.findByIdAndUpdate(
      id,
      {
        $set: updateData,
      },
      {
        new: true,
      }
    );

    if (!update) {
      return res
        .status(400)
        .json({ success: false, message: "Daily Expense not found" });
    }

    res.status(200).json({
      success: true,
      message: "Daily Expense updated successfully",
      data: update,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export default updateDailyExpense;

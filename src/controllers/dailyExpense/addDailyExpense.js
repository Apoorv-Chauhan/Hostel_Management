import { DailyExpense } from "../../models/DailyExpense.js";

const addDailyExpense = async (req, res) => {
  try {
    // DailyExpense data
    const { date, work, amount, status, branchName } = req.body;

    // check role
    if (req.user.role !== "Admin") {
      return res.status(403).json({
        success: "false",
        message: "only Admin can add Daily Expense",
      });
    }

    // validation
    if (
      !date.trim() ||
      !work.trim() ||
      !amount ||
      !status.trim() ||
      !branchName.trim()
    ) {
      return res
        .status(400)
        .json({ status: false, message: "Please fill all fields" });
    }

    // add DailyExpense

    const result = await DailyExpense.create({
      date,
      work,
      amount,
      status,
      branchName,
    });

    if (!result) {
      return res
        .status(400)
        .json({ success: false, message: "Daily Expense not added" });
    }

    res.status(200).json({
      success: true,
      message: "Daily Expense added successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export default addDailyExpense;

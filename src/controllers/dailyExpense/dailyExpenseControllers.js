import { DailyExpense } from "../../models/DailyExpense.js";

const addDailyExpense = async (req, res) => {
  try {
    // DailyExpense data
    const { date, work, amount, status, branch } = req.body;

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
      !branch.trim()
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
      branch,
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

export {
  addDailyExpense,
  getAllDailyExpenses,
  updateDailyExpense,
  deleteDailyExpense,
};

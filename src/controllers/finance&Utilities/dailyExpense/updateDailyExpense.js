import { DailyExpense } from "../../../models/DailyExpense.js";

const updateDailyExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    const { role } = req.user;

    // Role check
    if (role !== "Admin" && role !== "Warden") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Only Admins and Wardens can update expenses",
      });
    }

    
     let branchName;
    if(role==="Admin"){
       branchName=req.body.branchName;
    }
    else{
      branchName=req.user.branchName;
    }
    
    // ID validation
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Invalid Daily Expense ID",
      });
    }

    // Empty body check
    if (!updateData || Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Update data is required",
      });
    }

    // Required field check: At least one valid field should be present
    const allowedFields = ["amount", "date", "description", "category"];
    const providedFields = Object.keys(updateData);
    const isValidUpdate = providedFields.some(field => allowedFields.includes(field));

    if (!isValidUpdate) {
      return res.status(400).json({
        success: false,
        message: `Invalid update fields. Allowed fields: ${allowedFields.join(", ")}`,
      });
    }

    // Find the expense
    const existingExpense = await DailyExpense.findById(id);
    if (!existingExpense) {
      return res.status(404).json({
        success: false,
        message: "Daily Expense not found",
      });
    }

    // Warden access restriction
    if (role === "Warden" && existingExpense.branch !== branchName) {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Cannot update expenses from other branches",
      });
    }

    // Perform update
    const updatedExpense = await DailyExpense.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Daily Expense updated successfully",
      data: updatedExpense,
    });
  } catch (error) {
    console.error("Error updating Daily Expense:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export default updateDailyExpense;


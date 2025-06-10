import { DailyExpense } from "../../../models/DailyExpense.js";

const deleteDailyExpense = async (req, res) => {
  try {
    const { role } = req.user;
     let branchName;
    if(role==="Admin"){
       branchName=req.body;
    }
    else{
      branchName=req.user.branchName;
    }
    const { id } = req.params;

    // Validate ID
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Invalid Daily Expense ID",
      });
    }

    // Find the expense to delete
    const expenseToDelete = await DailyExpense.findById(id);

    if (!expenseToDelete) {
      return res.status(404).json({
        success: false,
        message: "Daily Expense not found",
      });
    }

    // Warden can only delete expenses from their own branch
    if (role === "Warden" && expenseToDelete.branch !== branchName) {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Cannot delete expenses from other branches",
      });
    }

    // Only Admins and Wardens allowed
    if (role !== "Admin" && role !== "Warden") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins and Wardens Only",
      });
    }

    // Proceed with deletion
    await DailyExpense.findByIdAndDelete(id);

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

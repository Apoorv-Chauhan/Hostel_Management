import { DailyExpense } from "../../../models/DailyExpense.js";

const addDailyExpense = async (req, res) => {
  try {
    // Extract role and branch from logged-in user
    const { role } = req.user;

    // Allow only Admins and Wardens
    if (role !== "Admin" && role !== "Warden") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins and Wardens Only",
      });
    }

     let branchName;
    if(role==="Admin"){
       branchName=req.body.branchName;
    }
    else{
      branchName=req.user.branchName;
    }

    // DailyExpense data from request body
    const { date, work, amount, status } = req.body;

    // Validation
    if (!date?.trim() || !work?.trim() || !amount || !status?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    // Use branchName from user data if not provided in body
    const branch = branchName;

    // Add DailyExpense
    const result = await DailyExpense.create({
      date,
      work,
      amount,
      status,
      branch,
    });

    if (!result) {
      return res.status(400).json({
        success: false,
        message: "Daily Expense not added",
      });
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

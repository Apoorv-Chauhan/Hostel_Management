import ElectricityBill from "../../../../models/ElectricityBill.js";

const getAllElectricityBills = async (req, res) => {
  try {
    const { role } = req.user;

    // Only Admins and Wardens are allowed
    if (!["Admin", "Warden"].includes(role)) {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins and Wardens Only",
      });
    }
      let branchName;

    if(role==="Admin"){
       branchName=req.body;
    }
    else{
      branchName=req.user.branchName;
    }


    // Wardens can only see their own branch bills
    const query = role === "Warden" ? { branchName } : {};

    // Fetch bills sorted by SNo
    const bills = await ElectricityBill.find(query).sort({ SNo: 1 });

    if (!bills.length) {
      return res.status(404).json({
        success: false,
        message: "No electricity bills found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Electricity bills retrieved successfully.",
      data: bills,
    });
  } catch (error) {
    console.error("Error fetching electricity bills:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export default getAllElectricityBills;


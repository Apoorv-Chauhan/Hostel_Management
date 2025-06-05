import ElectricityBill from "../../../../models/ElectricityBill.js";

const getAllElectricityBills = async (req, res) => {
  try {
    if (req.user.role !== "Admin" && req.user.role !== "Chef") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins or Chefs Only",
      });
    }

    const bills = await ElectricityBill.find().sort({ SNo: 1 });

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
      message: "Internal server error",
    });
  }
};

export default getAllElectricityBills;

import mongoose from "mongoose";
import ElectricityBill from "../../../../models/ElectricityBill.js";

const deleteElectricityBillById = async (req, res) => {
  try {
    const { role } = req.user;
    const { id } = req.params;

    // Allow Admin and Warden
    if (role !== "Admin" && role !== "Warden") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Only Admins and Wardens can delete electricity bills",
      });
    }
    let branchName;

    if(role==="Admin"){
       branchName=req.body;
    }
    else{
      branchName=req.user.branchName;
    }


    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Electricity bill ID is required.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid electricity bill ID format.",
      });
    }

    const billToDelete = await ElectricityBill.findById(id);

    if (!billToDelete) {
      return res.status(404).json({
        success: false,
        message: "Electricity bill not found.",
      });
    }

    // Restrict Warden to their branch bills only
    if (role === "Warden" && billToDelete.branchName !== branchName) {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Cannot delete bills from other branches",
      });
    }

    await ElectricityBill.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Electricity bill deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting electricity bill:", error);
    res.status(500).json({
      success: false,
      message: "Server error.",
    });
  }
};

export default deleteElectricityBillById;

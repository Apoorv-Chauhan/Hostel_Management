import mongoose from "mongoose";
import ElectricityBill from "../../../../models/ElectricityBill.js";

const updateElectricityBillById = async (req, res) => {
  try {
    const { role } = req.user;
    const { id } = req.params;
    const updateData = req.body;

    // Allow only Admin and Warden
    if (role !== "Admin" && role !== "Warden") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Only Admins and Wardens can update electricity bills",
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
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid electricity bill ID format.",
      });
    }

    // Empty update check
    if (!updateData || Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No fields provided to update.",
      });
    }

    // Find the bill
    const existingBill = await ElectricityBill.findById(id);
    if (!existingBill) {
      return res.status(404).json({
        success: false,
        message: "Electricity bill not found.",
      });
    }

    // Restrict Warden from updating other branches
    if (role === "Warden" && existingBill.branchName !== branchName) {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Cannot update bills from other branches",
      });
    }

    // Check if anything actually changed
    const isDifferent = Object.entries(updateData).some(([key, value]) => {
      return String(existingBill[key]) !== String(value);
    });

    if (!isDifferent) {
      return res.status(400).json({
        success: false,
        message: "No changes detected in update data.",
      });
    }

    // Perform update
    const updatedBill = await ElectricityBill.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: "Electricity bill updated successfully.",
      data: updatedBill,
    });
  } catch (error) {
    console.error("Error updating electricity bill:", error);
    res.status(500).json({
      success: false,
      message: "Server error.",
    });
  }
};

export default updateElectricityBillById;

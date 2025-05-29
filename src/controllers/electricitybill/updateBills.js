import mongoose from "mongoose";
import ElectricityBill from "../../models/ElectricityBill.js";

const updateElectricityBillById = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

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

    if (!updateData || Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No fields provided to update.",
      });
    }

    const existingBill = await ElectricityBill.findById(id);
    if (!existingBill) {
      return res.status(404).json({
        success: false,
        message: "Electricity bill not found.",
      });
    }

    let isDifferent = false;
    for (const key in updateData) {
      if (updateData.hasOwnProperty(key)) {
        if (existingBill[key] !== updateData[key]) {
          isDifferent = true;
          break;
        }
      }
    }

    if (!isDifferent) {
      return res.status(400).json({
        success: false,
        message: "No changes detected in update data.",
      });
    }

    const updatedBill = await ElectricityBill.findByIdAndUpdate(id, updateData, {
      new: true,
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

import mongoose from "mongoose";
import roomRent from "../../../../models/roomRent.js";

const updateRoomsRent = async (req, res) => {
  try {
    const { role } = req.user;

    if (role !== "Admin" && role !== "Warden") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Only Admins and Wardens can update room rents",
      });
    }
     let branchName;

    if(role==="Admin"){
       branchName=req.body.branchName;
    }
    else{
      branchName=req.user.branchName;
    }

    const { id } = req.params;
    const updateData = req.body;

    if (!id) {
      return res.status(400).json({ success: false, message: "Room rent ID is required." });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid room rent ID format." });
    }

    if (!updateData || Object.keys(updateData).length === 0) {
      return res.status(400).json({ success: false, message: "No fields provided to update." });
    }

    // Find existing record
    const existingRecord = await roomRent.findById(id);
    if (!existingRecord) {
      return res.status(404).json({ success: false, message: "Room rent record not found." });
    }

    // Warden branch restriction
    if (role === "Warden" && existingRecord.branchName !== branchName) {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Cannot update room rents from other branches",
      });
    }

    // Remove branchName from updateData to prevent branch changes
    if ("branchName" in updateData) {
      delete updateData.branchName;
    }

    // Set Mode based on PaymentMethod if provided
    if (updateData.PaymentMethod) {
      updateData.Mode = updateData.PaymentMethod === "offline" ? "cash" : updateData.Mode;
    }

    // Check if any update fields differ from existing data
    const isDifferent = Object.entries(updateData).some(
      ([key, value]) => String(existingRecord[key]) !== String(value)
    );
    if (!isDifferent) {
      return res.status(400).json({
        success: false,
        message: "No changes detected in update data.",
      });
    }

    const updatedRecord = await roomRent.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: "Successfully updated room rent data",
      data: updatedRecord,
    });
  } catch (error) {
    console.error("Error updating room rent:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export default updateRoomsRent;

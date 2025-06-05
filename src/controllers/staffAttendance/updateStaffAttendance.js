import mongoose from "mongoose";
import staffAttendance from "../../models/staffAttendance.js";

export const updateStaffAttendance = async (req, res) => {
  // Role check
  if (req.user.role !== "Admin" && req.user.role !== "Warden") {
    return res.status(403).json({
      success: false,
      message: "Access Denied: Admins and Wardens Only"
    });
  }

  try {
    const { id } = req.params; // attendance record ID
    const { present } = req.body;

    // Validate 'id' format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid attendance record ID."
      });
    }

    // Validate 'present' field is boolean
    if (typeof present !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "'present' field must be a boolean."
      });
    }

    // Find and update attendance record by ID
    const updatedRecord = await staffAttendance.findByIdAndUpdate(
      id,
      { present },
      { new: true }
    );

    if (!updatedRecord) {
      return res.status(404).json({
        success: false,
        message: "Attendance record not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Attendance updated successfully.",
      updatedRecord
    });

  } catch (error) {
    console.error("Error updating attendance:", error);
    res.status(500).json({
      success: false,
      message: "Server error."
    });
  }
};

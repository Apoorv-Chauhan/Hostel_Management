import { Complaint } from "../../models/Complaint.js";

const updateComplaint = async (req, res) => {
  try {
    if (
      req.user.role.toLowerCase().trim() !== "admin" &&
      req.user.role.toLowerCase().trim() !== "warden"
    ) {
      return res.status(403).json({
        success: false,
        message: "Only Admin and Warden can update complaint",
      });
    }

    const { id } = req.params;
    const updateData = req.body;

    if (!updateData) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid request" });
    }

    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid complaint id" });
    }

    if (updateData.status) {
      return res
        .status(400)
        .json({ success: false, message: "Status cannot be updated here" });
    }

    const updatedComplaint = await Complaint.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true }
    );

    if (!updatedComplaint) {
      return res
        .status(400)
        .json({ success: false, message: "Complaint not found" });
    }

    res.status(200).json({
      success: true,
      message: "Complaint updated successfully",
      data: updatedComplaint,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export default updateComplaint;

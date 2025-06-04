import { Complaint } from "../../models/Complaint.js";

const getAllComplaints = async (req, res) => {
  try {
    if (
      req.user.role.toLowerCase().trim() !== "admin" &&
      req.user.role.toLowerCase().trim() !== "warden"
    ) {
      return res.status(403).json({
        success: false,
        message: "Only Admin and Warden can request complaints data",
      });
    }

    const result = await Complaint.find({});

    if (!result || result.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No complaints found" });
    }

    return res.status(200).json({
      success: true,
      message: "Complaints retrieved successfully",
      data: result,
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export default getAllComplaints;

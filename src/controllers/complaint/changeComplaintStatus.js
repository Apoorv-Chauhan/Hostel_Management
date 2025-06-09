import { Complaint } from "../../models/Complaint.js";

const changeComplaintStatus = async (req, res) => {
  try {
    const { role, branchName } = req.user;

    if (role !== "Admin" && role !== "Warden") {
      return res
        .status(403)
        .json({
          success: false,
          message: "Access Denied: Admins and Wardens Only",
        });
    }

    const { id } = req.params;
    let { status } = req.body;
    const user = req.user;

    if (!["warden", "admin"].includes(user.role.toLowerCase())) {
      return res
        .status(403)
        .json({ success: false, message: "You are not authorized" });
    }

    if (!status) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid status" });
    }

    status = status.trim().toLowerCase();

    const validStatuses = ["pending", "working", "solved"];
    if (!validStatuses.includes(status)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid status" });
    }

    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid complaint id" });
    }

    const complaint = await Complaint.findByIdAndUpdate(
      id,
      { $set: { status } },
      { new: true }
    );

    if (!complaint) {
      return res
        .status(404)
        .json({ success: false, message: "Complaint not found" });
    }

    if (
      role.toLowerCase() === "warden" &&
      complaint.branchName !== branchName
    ) {
      return res
        .status(403)
        .json({
          success: false,
          message: "Access Denied: Cannot modify other branch complaints",
        });
    }

    res.status(200).json({
      success: true,
      message: "Complaint status updated successfully",
      data: complaint,
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export default changeComplaintStatus;

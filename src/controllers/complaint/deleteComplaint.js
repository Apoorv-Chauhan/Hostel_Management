import { Complaint } from "../../models/Complaint.js";

const deleteComplaint = async (req, res) => {
  try {
    if (
      req.user.role.toLowerCase().trim() !== "admin" &&
      req.user.role.toLowerCase().trim() !== "warden"
    ) {
      return res.status(403).json({
        success: false,
        message: "Only Admin and Warden can delete a complaint",
      });
    }

    const { id } = req.params;

    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid complaint id" });
    }

    const deletedComplaint = await Complaint.findByIdAndDelete(id);

    if (!deletedComplaint) {
      return res
        .status(400)
        .json({ success: false, message: "Complaint not found" });
    }

    res.status(200).json({
      success: true,
      message: "Complaint deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export default deleteComplaint;

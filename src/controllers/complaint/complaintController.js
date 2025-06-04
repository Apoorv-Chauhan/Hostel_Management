import { Complaint } from "../../models/Complaint.js";

const addComplaint = async (req, res) => {
  try {
    // check role
    if (
      req.user.role.toLowerCase().trim() !== "admin" &&
      req.user.role.toLowerCase().trim() !== "warden"
    ) {
      return res.status(403).json({
        success: "false",
        message: "only Admin and Warden can raise a complaint",
      });
    }

    // complaint data
    const { floor, room_no, date, issue, issue_description, branch } = req.body;

    // validation
    if (
      !floor ||
      !room_no?.trim() ||
      !date?.trim() ||
      !issue?.trim() ||
      !issue_description?.trim() ||
      !branch?.trim()
    ) {
      return res
        .status(400)
        .json({ status: false, message: "Please fill all fields" });
    }

    // add complaint

    const result = await Complaint.create({
      floor,
      room_no,
      date,
      issue,
      issue_description,
      branch,
    });

    if (!result) {
      return res
        .status(400)
        .json({ success: false, message: "Complaint not added" });
    }

    res.status(200).json({
      success: true,
      message: "Complaint added successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const getAllComplaints = async (req, res) => {
  try {
    // check role
    if (
      req.user.role.toLowerCase().trim() !== "admin" &&
      req.user.role.toLowerCase().trim() !== "warden"
    ) {
      return res.status(403).json({
        success: "false",
        message: "only Admin and Warden can request for complaints data",
      });
    }

    const result = await Complaint.find({});
    if (!result) {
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
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const updateComplaint = async (req, res) => {
  try {
    // check role
    if (
      req.user.role.toLowerCase().trim() !== "admin" ||
      req.user.role.toLowerCase().trim() !== "warden"
    ) {
      return res.status(403).json({
        success: "false",
        message: "only Admin and Warden can update complaint",
      });
    }

    const { id } = req.params;

    const updateData = req.body;

    if (updateData?.status) {
      return res.status(400).json({
        success: false,
        message: "Status cannot be updated",
      });
    }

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

    const update = await Complaint.findByIdAndUpdate(
      id,
      {
        $set: updateData,
      },
      {
        new: true,
      }
    );

    if (!update) {
      return res
        .status(400)
        .json({ success: false, message: "Complaint not found" });
    }

    res.status(200).json({
      success: true,
      message: "Complaint updated successfully",
      data: update,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const deleteComplaint = async (req, res) => {
  try {
    // check role
    if (
      req.user.role.toLowerCase().trim() !== "admin" &&
      req.user.role.toLowerCase().trim() !== "warden"
    ) {
      return res.status(403).json({
        success: "false",
        message: "only Admin and Warden can delete a complaint",
      });
    }
    const { id } = req.params;

    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid complaint id" });
    }

    const del = await Complaint.findByIdAndDelete(id);

    if (!del) {
      return res
        .status(400)
        .json({ success: false, message: "Complaint not found" });
    }

    res.status(200).json({
      success: true,
      message: "Complaint deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const changeComplaintStatus = async (req, res) => {
  try {
    // check role
    if (
      req.user.role.toLowerCase().trim() !== "admin" &&
      req.user.role.toLowerCase().trim() !== "warden"
    ) {
      return res.status(403).json({
        success: "false",
        message: "only Admin and Warden can change complaint status",
      });
    }

    const { id } = req.params;

    let { status } = req.body;

    const user = req.user;

    if (user.role !== "warden") {
      if (user.role !== "admin") {
        return res
          .status(403)
          .json({ success: false, message: "You are not authorized" });
      }
    }
    if (status !== "pending") {
      if (status !== "working") {
        if (status !== "solved") {
          return res
            .status(400)
            .json({ success: false, message: "Invalid status" });
        }
      }
    }

    if (!status) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid status" });
    }

    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid complaint id" });
    }

    status = status.trim();

    const complaint = await Complaint.findByIdAndUpdate(
      id,
      {
        $set: { status: status.toLowerCase() },
      },
      { new: true }
    );

    if (!complaint) {
      return res
        .status(404)
        .json({ success: false, message: "Complaint not found" });
    }

    res.status(200).json({
      success: true,
      message: "Complaint status updated successfully",
      data: complaint,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export {
  addComplaint,
  getAllComplaints,
  updateComplaint,
  deleteComplaint,
  changeComplaintStatus,
};

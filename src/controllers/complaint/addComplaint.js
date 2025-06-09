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

    const { floor, room_no, date, issue, issue_description, branchName } =
      req.body;

    if (
      !floor ||
      !room_no?.trim() ||
      !date?.trim() ||
      !issue?.trim() ||
      !issue_description?.trim() ||
      !branchName?.trim()
    ) {
      return res
        .status(400)
        .json({ success: false, message: "Please fill all fields" });
    }

    const result = await Complaint.create({
      floor,
      room_no,
      date,
      issue,
      issue_description,
      branchName,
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
    res.status(500).json({ success: false, error: error.message });
  }
};

export default addComplaint;

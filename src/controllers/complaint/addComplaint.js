import { Complaint } from "../../models/Complaint.js";

const addComplaint = async (req, res) => {
  try {
    const { role } = req.user;

    if (role !== "Admin" && role !== "Warden") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins and Wardens Only",
      });
    }

    let branchName;
    if(role==="Admin"){
       branchName=req.body.branchName;
    }
    else{
      branchName=req.user.branchName;
    }

    const { floor, room_no, date, issue, issue_description } = req.body;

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

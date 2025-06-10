import { Complaint } from "../../models/Complaint.js";

const updateComplaint = async (req, res) => {
  try {
    const { role } = req.user;
          if (role !== "Admin"&& role!=="Warden") {
        return res.status(403).json({ success: false, message: "Access Denied: Admins Only" });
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
    if (
      role.toLowerCase() === "warden" &&
      updatedComplaint.branchName !== branchName
    ) {
      return res
        .status(403)
        .json({
          success: false,
          message: "Access Denied: Cannot modify other branch complaints",
        });
    }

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

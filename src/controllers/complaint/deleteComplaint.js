import { Complaint } from "../../models/Complaint.js";

const deleteComplaint = async (req, res) => {
  try {
    const { role } = req.user;

    if (role !== "Admin" && role !== "Warden") {
      return res
        .status(403)
        .json({
          success: false,
          message: "Access Denied: Admins and Wardens Only",
        });
    }
    let branchName;
    if(role==="Admin"){
       branchName=req.body;
    }
    else{
      branchName=req.user.branchName;
    }
    const { id } = req.params;

    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid complaint id" });
    }

    const deletedComplaint = await Complaint.findByIdAndDelete(id);

    if (
      role.toLowerCase() === "warden" &&
      deletedComplaint.branchName !== branchName
    ) {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Cannot delete complaint from another branch",
      });
    }

    await Complaint.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Complaint deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export default deleteComplaint;

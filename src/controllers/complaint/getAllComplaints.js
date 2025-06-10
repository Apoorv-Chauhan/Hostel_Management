import { Complaint } from "../../models/Complaint.js";

const getAllComplaints = async (req, res) => {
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
    let result = [];
    if(role==="Admin"){
       branchName=req.body;
       result = await Complaint.find({});
    }
    else{
      branchName=req.user.branchName;
      result = await Complaint.find({ branchName });
    }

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

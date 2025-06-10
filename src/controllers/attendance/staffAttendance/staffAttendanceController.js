import User from "../../../models/User.js";
const getAllStaffDataForAttendance = async (req, res) => {
  if (req.user.role !== "Admin" && req.user.role !== "Warden") {
    return res.status(403).json({ success: false, message: "Access Denied: Admins and Wardens Only" });

  }

  try {
    let branchName;
    if(role==="Admin"){
       branchName=req.body.branchName;
    }
    else{
      branchName=req.user.branchName;
    }

    const staffList = await User.find({ branchName: branch });

    const result = staffList.map(staff => ({
      id: staff._id,
      staffName: staff.staffName,
      role: staff.role,
      shift: staff.shift,
      branchName: staff.branchName
    }));

    res.status(200).json({
      message: "Staff data fetched successfully",
      data: result
    });
  } catch (error) {
    console.error("Error fetching staff data:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export default getAllStaffDataForAttendance;

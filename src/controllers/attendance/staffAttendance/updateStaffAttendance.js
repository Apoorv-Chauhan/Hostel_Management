import staffAttendance from "../../../models/staffAttendance.js";
import User from "../../../models/User.js";
const updateStaffAttendance = async (req, res) => {
  try {
    const { attendanceList } = req.body;

    if (!Array.isArray(attendanceList) || attendanceList.length === 0) {
      return res.status(400).json({ message: "Invalid attendance list" });
    }

    const { role } = req.user;
    if (role !== "Admin" && role !== "Warden") {
      return res.status(403).json({ message: "Access Denied" });
    }
    let branchName;
    if(role==="Admin"){
       branchName=req.body.branchName;
    }
    else{
      branchName=req.user.branchName;
    }

    const today = new Date();
    const startOfDay = new Date(today.setHours(0, 0, 0, 0));

    
    let attendanceDoc = await staffAttendance.findOne({
      date: startOfDay,
      branchName: branchName
    });

    if (!attendanceDoc) {
      attendanceDoc = new staffAttendance({
        date: startOfDay,
        branchName: branchName,
        attendance: []
      });
    }

    for (const entry of attendanceList) {
      const userId = entry.id || entry.userId;
      const present = entry.present;

      const user = await User.findById(userId);
      if (!user || user.branchName !== branchName) continue;

      const index = attendanceDoc.attendance.findIndex(a => a.uid.toString() === userId);
      const userObj = {
        uid: user._id,
        staffName: user.staffName,
        role: user.role,
        shift: user.shift,
        present: present
      };

      if (index >= 0) {
        
        attendanceDoc.attendance[index] = userObj;
      } else {
        
        attendanceDoc.attendance.push(userObj);
      }
    }

    await attendanceDoc.save();

    res.status(200).json({
      message: "Staff attendance updated successfully",
      updatedEntries: attendanceDoc.attendance
    });

  } catch (error) {
    console.error("Error updating staff attendance:", error);
    res.status(500).json({ message: "Internal Server Error", error });
  }
};

export default updateStaffAttendance;


    
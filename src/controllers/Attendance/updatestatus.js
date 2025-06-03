import Register from '../../models/Register.js';
import Attendance from '../../models/Attendance.js'; 
import Summary from '../../models/summary.js'; 
import Room from '../../models/Room.js';


 const markAttendanceAndGetSummary = async (req, res) => {
  try {
    const { attendanceList } = req.body;

    if (!Array.isArray(attendanceList) || attendanceList.length === 0) {
      return res.status(400).json({ message: "Invalid attendance data" });
    }

    const { role, branchName } = req.user;

    if (role !== "Admin" && role !== "Warden") {
      return res.status(403).json({ message: "Access Denied" });
    }

    const today = new Date();
    const startOfDay = new Date(today.setHours(0, 0, 0, 0));

    const attendanceEntries = [];

    for (const a of attendanceList) {
      const idToSearch = a.userId || a.id;
      if (!idToSearch) {
        continue;
      }

      const user = await Register.findById(idToSearch);

      if (user && (role === "Admin" || user.branchName === branchName)) {
        const entry = {
          userId: user._id,
          userName: user.Name,
          foodType: user.FoodType,
          status: a.present,
          roomNo: user.RoomNo,
          floorNumber: user.Floor,
          branchName: user.Branch
        };
        attendanceEntries.push(entry);
      }
    }

    const attendanceDoc = await Attendance.findOneAndUpdate(
      { date: startOfDay, branchName: branchName },
      {
        date: startOfDay,
        branchName: branchName,
        attendanceList: attendanceEntries
      },
      { upsert: true, new: true }
    );

    res.status(200).json({
      message: "Attendance marked successfully",
      attendanceId: attendanceDoc._id
    });

  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};
export default markAttendanceAndGetSummary;
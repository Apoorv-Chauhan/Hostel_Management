import Register from '../../../models/Register.js';
import Attendance from '../../../models/Attendance.js'; 
import Summary from '../../../models/summary.js'; 

const markAttendanceAndGetSummary = async (req, res) => {
  try {
    const { attendanceList } = req.body;

    if (!Array.isArray(attendanceList) || attendanceList.length === 0) {
      return res.status(400).json({ message: "Invalid attendance data" });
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

    const now = new Date();
    const istDate = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));

    const year = istDate.getFullYear();
    const month = String(istDate.getMonth() + 1).padStart(2, "0");
    const day = String(istDate.getDate()).padStart(2, "0");

    const startOfDay = `${year}-${month}-${day}`; // "2025-06-06"





    const attendanceEntries = [];

    for (const a of attendanceList) {
      const idToSearch = a.userId || a.id;
      if (!idToSearch) continue;

      const user = await Register.findById(idToSearch);

      if (user && (role === "Admin" || user.branchName === branchName)) {
        attendanceEntries.push({
          userId: user._id,
          userName: user.Name,
          foodType: user.FoodType,
          status: a.present,
          roomNo: user.RoomNo,
          floorNumber: user.Floor,
          branchName: user.branchName
        });
      }
    }

    const attendanceDoc = await Attendance.findOneAndUpdate(
      { date: startOfDay, branchName: branchName }, 
      {
        $set: {
          date: startOfDay,
          attendanceList: attendanceEntries
        },
        $setOnInsert: {
          branchName: branchName
        }
      },
      { upsert: true, new: true }
    );

    // Calculate summary
 const totalPresent = attendanceEntries.filter(u => u.status === true).length;
const vegCount = attendanceEntries.filter(u => u.status === true && u.foodType === "Veg").length;
const nonVegCount = attendanceEntries.filter(u => u.status === true && u.foodType === "Non-Veg").length;

// Default to the user's branchName from req.user
const branch = branchName || "Common";

const updatedSummary = await Summary.findOneAndUpdate(
  { branchName: branch, date: startOfDay }, // 🔥 ensures per-day summary
  {
    totalPresent,
    totalVeg: vegCount,
    totalNonVeg: nonVegCount,
    date: startOfDay
  },
  { upsert: true, new: true }
);

res.status(200).json({
  message: "Attendance marked successfully",
  attendanceId: attendanceDoc._id,
  data: [updatedSummary] // return as array to match previous shape
});


  } catch (error) {
    console.error("Error in markAttendanceAndGetSummary:", error);
    res.status(500).json({ message: "Internal Server Error", data: error });
  }
};

export default markAttendanceAndGetSummary;

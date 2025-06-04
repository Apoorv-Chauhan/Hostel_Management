import Register from '../../models/Register.js';
import Attendance from '../../models/Attendance.js'; 
import Summary from '../../models/summary.js'; 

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
    const presentEntries = attendanceEntries.filter(e => e.status === true);
    const presentUserIds = presentEntries.map(e => e.userId);
    const presentUsers = await Register.find({ _id: { $in: presentUserIds } });

    const branchSummaries = {};

    for (const user of presentUsers) {
      const branch = user.branchName || "Common";
      if (!branchSummaries[branch]) {
        branchSummaries[branch] = { totalPresent: 0, totalVeg: 0, totalNonVeg: 0 };
      }

      branchSummaries[branch].totalPresent++;
      if (user.FoodType === "Veg") branchSummaries[branch].totalVeg++;
      if (user.FoodType === "Non-Veg") branchSummaries[branch].totalNonVeg++;
    }

    const summaryUpdates = Object.entries(branchSummaries).map(
      async ([branch, { totalPresent, totalVeg, totalNonVeg }]) => {
        await Summary.findOneAndUpdate(
        { branchName: branch },
        {
          totalPresent,
          totalVeg,
          totalNonVeg,
          date: new Date() // if you still want to track the last updated date
        },
        { upsert: true, new: true }
      );

      }
    );

    await Promise.all(summaryUpdates);

    res.status(200).json({
      message: "Attendance marked successfully",
      attendanceId: attendanceDoc._id
    });

  } catch (error) {
    console.error("Error in markAttendanceAndGetSummary:", error);
    res.status(500).json({ message: "Internal Server Error", data: error });
  }
};

export default markAttendanceAndGetSummary;

import Register from '../../models/Register.js';
import Attendance from '../../models/Attendance.js'; 
import Summary from '../../models/summary.js'; // Your attendance model

export const markAttendanceAndGetSummary = async (req, res) => {
  try {
    const { attendanceList } = req.body;
   
    if (!Array.isArray(attendanceList) || attendanceList.length === 0) {
      return res.status(400).json({ message: "Invalid attendance data" });
    }

    const today = new Date(); 
    const startOfDay = new Date(); 
    startOfDay.setHours(0, 0, 0, 0);


    const attendanceDocs = [];

    for (const a of attendanceList) {
      if (a.present) {
        const user = await Register.findById(a.userId);
        if (user) {
          attendanceDocs.push({
            userId: a.userId,
            date: today,
            roomNo: user.RoomNo, 
          });
        }
      }
    }

   
    const userIds = attendanceList.map(a => a.userId);
    await Attendance.deleteMany({
      date: { $gte: startOfDay },
      userId: { $in: userIds }
    });

    
    if (attendanceDocs.length > 0) {
      await Attendance.insertMany(attendanceDocs);
    }

    const presentUserIds = attendanceDocs.map(doc => doc.userId);
    const presentUsers = await Register.find({ _id: { $in: presentUserIds } });

    const totalPresent = presentUsers.length;
    const totalVeg = presentUsers.filter(u => u.FoodType === "Veg").length;
    const totalNonVeg = presentUsers.filter(u => u.FoodType === "Non-Veg").length;
    
    
    await Summary.findOneAndUpdate(
      { date: startOfDay },
      { totalPresent, totalVeg, totalNonVeg, date: startOfDay },
      { upsert: true, new: true }
    );


    res.status(200).json({
      message: "Attendance marked successfully",
      totalPresent,
      totalVeg,
      totalNonVeg,
    });

  } catch (error) {
    console.error("Error marking attendance:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

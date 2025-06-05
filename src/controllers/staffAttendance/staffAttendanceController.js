import mongoose from "mongoose";
import staffAttendance from "../../models/staffAttendance.js";
import User from "../../models/User.js";

export const getStaffAttendanceWithUsers = async (req, res) => {
  if (req.user.role !== "Admin" && req.user.role !== "Warden") {
    return res.status(403).json({
      success: false,
      message: "Access Denied: Admins and Wardens Only"
    });
  }

  try {
    const branch = req.user.branchName;
    const dateFilter = req.query.date;
    const dateToUse = dateFilter
      ? new Date(dateFilter).toISOString().split("T")[0]
      : "All Records";

    const users = await User.find({ branchName: branch });

    if (!users.length) {
      return res.status(200).json({
        success: true,
        branchName: branch,
        date: dateToUse,
        users: [],
        message: "No users found for this branch."
      });
    }

    const userAttendanceArray = [];

    for (const user of users) {
      const filter = {
        uid: new mongoose.Types.ObjectId(user._id),
        branchName: branch
      };

      if (dateFilter) {
        const dateStart = new Date(dateFilter);
        const dateEnd = new Date(dateFilter);
        dateEnd.setDate(dateEnd.getDate() + 1);
        filter.date = { $gte: dateStart, $lt: dateEnd };
      }

      const records = await staffAttendance.find(filter).lean();

      let attendanceArray;

      if (dateFilter) {
        const isPresent = records.length > 0 ? records[0].present : false;

        attendanceArray = [{
          date: dateToUse,
          status: isPresent ? "Present" : "Absent"
        }];

        await staffAttendance.findOneAndUpdate(
          { uid: user._id, branchName: branch, date: new Date(dateFilter) },
          {
            $set: {
              present: isPresent,
              staffName: user.staffName,
              role: user.role,
              shift: user.shift,
              branchName: branch,
            }
          },
          { upsert: true, new: true }
        );

      } else {
        attendanceArray = records.map(record => ({
          date: new Date(record.date).toISOString().split("T")[0],
          status: record.present ? "Present" : "Absent"
        }));
      }

      userAttendanceArray.push({
        id: user._id,
        staffName: user.staffName,
        role: user.role,
        shift: user.shift,
        attendance: attendanceArray
      });
    }

    res.status(200).json({
      success: true,
      branchName: branch,
      date: dateToUse,
      users: userAttendanceArray
    });

  } catch (error) {
    console.error("Error fetching staff attendance:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

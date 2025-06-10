import express from "express";

import getAllStaffAttendance from "../controllers/attendance/staffAttendance/staffAttendanceController.js";
import updateStaffAttendance from "../controllers/attendance/staffAttendance/updateStaffAttendance.js";

import protect from "../utils/authMiddleware.js";

const staffAttendancerouter = express.Router();

staffAttendancerouter.get("/staff-attendance", protect, getAllStaffAttendance);
staffAttendancerouter.post("/update-staff-attendance", protect, updateStaffAttendance);


export default staffAttendancerouter;

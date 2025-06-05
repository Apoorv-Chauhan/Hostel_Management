import express from "express";
import { getStaffAttendanceWithUsers } from "../controllers/staffAttendance/staffAttendanceController.js";
import protect from "../utils/authMiddleware.js";
import { updateStaffAttendance } from "../controllers/staffAttendance/updateStaffAttendance.js";

const staffAttendancerouter = express.Router();

staffAttendancerouter.get("/staff/attendance", protect, getStaffAttendanceWithUsers);
staffAttendancerouter.post('/updateStaffAttendance', protect, updateStaffAttendance);

export default staffAttendancerouter;

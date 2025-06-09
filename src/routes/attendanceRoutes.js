    import express from 'express';
    import  getAllRoomDataWithUsers  from '../controllers/attendance/residentsAttendance/AttendanceController.js';
    import  markAttendanceAndGetSummary  from '../controllers/attendance/residentsAttendance/updatestatus.js';
    import protect from '../utils/authMiddleware.js';
    const router = express.Router();
    router.use(protect);
    router.get("/room-data", getAllRoomDataWithUsers);
    router.post('/rooms-with-users', markAttendanceAndGetSummary);

   export { router as attendanceRouter };
;


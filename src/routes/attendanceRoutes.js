    import express from 'express';
    import { getAllRoomDataWithUsers } from '../controllers/Attendance/AttendanceController.js';
    import { markAttendanceAndGetSummary } from '../controllers/Attendance/updatestatus.js';
    const router = express.Router();

    router.get("/room-data", getAllRoomDataWithUsers);
    router.post('/rooms-with-users', markAttendanceAndGetSummary);

   export { router as attendanceRouter };
;


import express from 'express';
import { getAllRoomDataWithUsers } from '../controllers/AttendanceController.js';

const router = express.Router();

router.get("/room-data", getAllRoomDataWithUsers);

export default router;


import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import cookieParser from "cookie-parser";
import { connectDb } from "./src/config/dbConfig.js";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
dotenv.config();
import inventoryRoutes from "./src/routes/inventoryRoutes.js";
import expensesRoutes from "./src/routes/expensesRoutes.js";
import { EventEmitter } from "events";
EventEmitter.defaultMaxListeners = 20;
import { certificateRoutes } from "./src/routes/certificateRoutes.js";
import { complaintRoutes } from "./src/routes/complaintRoutes.js";
import { payrollRoutes } from "./src/routes/payrollRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import { dailyExpenseRoutes } from "./src/routes/dailyExpenseRoutes.js";
import roomRouter from "./src/routes/roomRoutes.js";
import registerroute from "./src/routes/RegisterRoute.js";
import foodMenuRouter from "./src/routes/FoodMenuRoute.js";
import { attendanceRouter } from "./src/routes/attendanceRoutes.js";
import employeeRouter from "./src/routes/employeeRoutes.js";
import RemainderRouter from "./src/routes/remainderRoute.js";
import electricityBillRouter from "./src/routes/electricityBillRoutes.js";
import achievementRoutes from "./src/routes/achievementRoutes.js";
import dashRouter from "./src/routes/dashboardRoutes.js";
import RoomrentRouter from "./src/routes/roomRentRoutes.js";

import staffAttendancerouter from "./src/routes/staffAttendanceRoutes.js";

import staffAttendancerouter from "./src/routes/staffAttendanceRoutes.js";
import { storeRoomInventoryRoutes } from "./src/routes/storeRoomInventoryRoutes.js";
import { storeRoomExpenseRoutes } from "./src/routes/storeRoomExpenseRoutes.js";

const port = process.env.PORT || 5000;
const app = express();

app.use(helmet());

app.use(
  cors({
    origin: ["http://localhost:5173"],

    credentials: true,
  })
);

const loginLimiter = rateLimit({
  max: 100,
  windowMs: 60 * 60 * 1000,
  message: "Too many requests from this IP, please try again after an hour",
});
app.use("/api/users/v1/login", loginLimiter);

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use("/api/users/v1", userRoutes);
app.use("/api/achievements/v1", achievementRoutes);
app.use("/api/inventory/v1", inventoryRoutes);
app.use("/api/expenses/v1", expensesRoutes);
app.use("/api/employee/v1", employeeRouter);
app.use("/api/rooms/v1", roomRouter);
app.use("/api/register/v1", registerroute);
app.use("/api/kitchen/v1", foodMenuRouter);
app.use("/api/attendance/v1", attendanceRouter);
app.use("/api/birthday/v1", RemainderRouter);
app.use("/api/electricity/v1", electricityBillRouter);
app.use("/api/v1/certificate", certificateRoutes);
app.use("/api/v1/complaint", complaintRoutes);
app.use("/api/v1/payroll", payrollRoutes);
app.use("/api/v1/daily_expense", dailyExpenseRoutes);
app.use("/api/v1/dashboard", dashRouter);

app.use("/api/staffAttendance/v1", staffAttendancerouter);

app.use("/api/payement/v1/", RoomrentRouter);
app.use("/api/staffAttendance/v1", staffAttendancerouter);

app.use("/api/v1/store_room_expense", storeRoomExpenseRoutes);
app.use("/api/v1/store_room_inventory", storeRoomInventoryRoutes);

async function startServer() {
  try {
    await connectDb();
    app.listen(port, () => {
      console.log(`✅ Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("❌ Failed to start the server:", error);
  }
}

startServer();

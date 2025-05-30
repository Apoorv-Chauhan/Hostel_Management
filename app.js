import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import cookieParser from "cookie-parser";
import { connectDb } from "./src/config/dbConfig.js";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
dotenv.config();
import { EventEmitter } from "events";
EventEmitter.defaultMaxListeners = 20; // or higher if needed

import userRoutes from "./src/routes/userRoutes.js";

import { certificateRoutes } from "./src/routes/certificateRoutes.js";
import { complaintRoutes } from "./src/routes/complaintRoutes.js";
import { payrollRoutes } from "./src/routes/payrollRoutes.js";
import { dailyExpenseRoutes } from "./src/routes/dailyExpenseRoutes.js";

const port = process.env.PORT || 5000;

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);

const limiter = rateLimit({
  max: 100,
  windowMs: 60 * 60 * 1000,
  message: "Too many requests from this IP, please try again after an hour",
});
app.use("/api/users/v1/login", limiter);

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use("/api/users/v1", userRoutes);

//certificate
app.use("/api/v1/certificate", certificateRoutes);

//complaint
app.use("/api/v1/complaint", complaintRoutes);

//payroll management
app.use("/api/v1/payroll", payrollRoutes);

//daily expense
app.use("/api/v1/daily_expense", dailyExpenseRoutes);

// Start server
async function startServer() {
  try {
    await connectDb();
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to start the server:", error);
  }
}

startServer();

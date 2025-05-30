


import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import cookieParser from "cookie-parser";
import { connectDb } from "./src/config/dbConfig.js";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { EventEmitter } from "events";
import path from "path";

dotenv.config();

EventEmitter.defaultMaxListeners = 20;

import userRoutes from "./src/routes/userRoutes.js";
import achievementRoutes from "./src/routes/achievementRoutes.js";

const port = process.env.PORT || 5000;
const app = express();

app.use(helmet());

app.use(
  cors({
    origin: ['http://localhost:5173'],
    credentials: true,
  })
);

app.use("/uploads", express.static(path.join("uploads")));

const limiter = rateLimit({
  max: 100,
  windowMs: 60 * 60 * 1000, // 1 hour
  message: "Too many requests from this IP, please try again after an hour",
});
app.use("/api/users/v1/login", limiter);

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use("/api/users/v1", userRoutes);
app.use("/api/achievements/v1", achievementRoutes);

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

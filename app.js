import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import cookieParser from "cookie-parser";
import { connectDb } from "./src/config/dbConfig.js";
import rateLimit from "express-rate-limit";
import helmet from "helmet";

dotenv.config();
import employeeRoutes from "./src/routes/employeeRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import inventoryRoutes from "./src/routes/inventoryRoutes.js";
import expensesRoutes from "./src/routes/expensesRoutes.js";  

const port = process.env.PORT || 5000;

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: ['http://localhost:5173'],
    credentials: true,
  })
);

const loginLimiter = rateLimit({
  max: 100,
  windowMs: 60 * 60 * 1000,
  message: "Too many requests from this IP, please try again after an hour"
});
app.use("/api/users/v1/login", loginLimiter);

const expenseLimiter = rateLimit({
  max: 100,
  windowMs: 60 * 60 * 1000,
  message: "Too many expense requests from this IP, please try again after an hour"
});
app.use("/api/expenses/v1/additem", expenseLimiter); 

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use("/api/users/v1", userRoutes);
app.use("/api/inventory/v1", inventoryRoutes);
app.use("/api/expenses/v1", expensesRoutes);  
app.use("/api/employee/v1",employeeRoutes);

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

import dotenv from "dotenv";
dotenv.config(); // MUST be FIRST

import express from "express";
import cors from "cors";
import multer from "multer";
import mongoose from "mongoose";

import connectDB from "./config/db.js";

import authrouter from "./routes/authRoutes.js";
import router from "./routes/employeeRoutes.js";
import profilerouter from "./routes/profileRoutes.js";
import attendenceRouter from "./routes/attendanceRoutes.js";
import leaveRouter from "./routes/leaveRouter.js";
import payslipRouter from "./routes/payslipRouter.js";
import dashboardRouter from "./routes/dashboardRoutes.js";

import { serve } from "inngest/express";
import { inngest, functions } from "./inngest/index.js";

const app = express();
const PORT = process.env.PORT || 4000;

// ======================
// MIDDLEWARE
// ======================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(multer().none());

// ======================
// HEALTH CHECK
// ======================
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "EMS Backend Running Successfully 🚀",
  });
});

// ======================
// DB STATUS
// ======================
app.get("/api/dbstatus", (req, res) => {
  const states = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };

  res.json({
    success: true,
    dbState: states[mongoose.connection.readyState] || "unknown",
  });
});

// ======================
// ROUTES
// ======================
app.use("/api/auth", authrouter);
app.use("/api/employees", router);
app.use("/api/profile", profilerouter);
app.use("/api/attendance", attendenceRouter);
app.use("/api/leaves", leaveRouter);
app.use("/api/payslips", payslipRouter);
app.use("/api/dashboard", dashboardRouter);

// ======================
// INNGEST
// ======================
app.use(
  "/api/inngest",
  serve({
    client: inngest,
    functions,
  })
);

// ======================
// SERVER START (LOCAL ONLY)
// ======================
if (!process.env.VERCEL) {
  const startServer = async () => {
    try {
      await connectDB();
      console.log("✅ Database Connected");

      app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
      });
    } catch (err) {
      console.error("❌ DB Connection Failed:", err.message);
      process.exit(1);
    }
  };

  startServer();
}

// ======================
// EXPORT (Vercel)
// ======================
// Connect to DB when running on Vercel serverless so handlers can use DB
if (process.env.VERCEL) {
  (async () => {
    try {
      await connectDB();
      console.log("✅ Database Connected (serverless)");
    } catch (err) {
      console.error("❌ Serverless DB Connection Failed:", err.message);
    }
  })();
}
export default app;
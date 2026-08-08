import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/connectDb.js";
import cookieParser from "cookie-parser";
import cors from "cors";

import authRouter from "./routes/auth.route.js";
import userRouter from "./routes/user.route.js";
import interviewRouter from "./routes/interview.route.js";
import paymentRouter from "./routes/payment.route.js";

dotenv.config();

const app = express();

// CORS

console.log("CORS CONFIG LOADED");
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://ai-interview-agent-9ahx.vercel.app",
      "https://ai-interview-agent.vercel.app",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Middleware
app.use(express.json());
app.use(cookieParser());

// Debug logger
app.use((req, res, next) => {
  console.log("REQUEST:", req.method, req.originalUrl);
  next();
});

// Routes
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/interview", interviewRouter);
app.use("/api/payment", paymentRouter);

// Test route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "AI Interview Agent API is running",
  });
});

const PORT = process.env.PORT || 6000;

connectDb();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
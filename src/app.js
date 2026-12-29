import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import submissionRouter from "./routes/submissionRoute.js";
import adminRoutes from "./routes/adminRoutes.js";
import cookieParser from "cookie-parser";
// import route from "./routes/smsRoute.js";
import cors from "cors";
const app = express();

dotenv.config();
app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin:"https://laxmi-sunrise-bank-kyc-update.netlify.app",
  // origin:"http://localhost:5173",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));
connectDB();
app.get("/hello", async (req, res) => {
  res.json({ message: "Hello from the backend!" });
});
app.use("/api/admin", adminRoutes);
app.use("/api", submissionRouter);
// app.use("/api/sms", route);
export default app;
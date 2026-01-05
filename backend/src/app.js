import "dotenv/config"; // MUST be first
import express from "express";
import cors from "cors";

import sessionConfig from "./config/session.config.js";

import authRoutes from "./routes/auth.routes.js";
import vendorRoutes from "./routes/vendor.routes.js";
import vendorProfileRoutes from "./routes/vendorProfile.routes.js";
import messageRoutes from "./routes/message.routes.js";
import jobRoutes from "./routes/job.routes.js"; // ✅ MISSING BEFORE

const app = express();

// ---------- MIDDLEWARE ----------
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(sessionConfig);

// ---------- ROUTES ----------
app.use("/auth", authRoutes);
app.use("/vendors", vendorRoutes);
app.use("/vendor", vendorProfileRoutes);
app.use("/messages", messageRoutes);
app.use("/jobs", jobRoutes); // ✅ FIXES 404

// ---------- HEALTH CHECK ----------
app.get("/", (req, res) => {
  res.json({ message: "Renomate backend is running 🚀" });
});

export default app;

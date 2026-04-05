import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import { protect } from "./middleware/authMiddleware";
import { adminOnly } from "./middleware/adminMiddleware";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("SutraMeet API running...");
});

// Protected route
app.get("/api/profile", protect, (req: any, res) => {
  res.json({
    msg: "Protected route accessed",
    user: req.user
  });
});

// Admin route
app.get("/api/admin", protect, adminOnly, (req: any, res) => {
  res.json({
    msg: "Welcome Admin 🔥",
    user: req.user
  });
});

// Connect DB
console.log("ENV CHECK:", process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI as string)
  .then(() => {
    console.log("DB Connected");

    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((err) => console.log("DB Error:", err));
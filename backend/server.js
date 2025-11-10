import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import mongoose from "mongoose"
import authRoutes from "./routes/auth.js"
import jobRoutes from "./routes/jobs.js"
import recommendationRoutes from "./routes/recommendations.js"
import analyticsRoutes from "./routes/analytics.js"
import studentRoutes from "./routes/students.js"
import employerRoutes from "./routes/employers.js"
import profileRoutes from "./routes/profile.js"
import applicantRoutes from "./routes/applicants.js"
import placementRoutes from "./routes/placements.js"
import settingsRoutes from "./routes/settings.js"
import activitiesRoutes from "./routes/activities.js"
import { errorHandler } from "./middleware/errorHandler.js"
import { seedDefaultUsers } from "./utils/seedUsers.js"

dotenv.config()

const app = express()

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  }),
)
app.use(express.json())
app.use(express.urlencoded({ limit: "10mb", extended: true }))

// Database Connection
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/career-platform")
  .then(async () => {
    console.log("✅ MongoDB connected");
    await seedDefaultUsers(); // <-- Run once after successful DB connection
  })
  .catch((err) => console.log("MongoDB connection error:", err));

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/jobs", jobRoutes)
app.use("/api/recommendations", recommendationRoutes)
app.use("/api/analytics", analyticsRoutes)
app.use("/api/students", studentRoutes)
app.use("/api/employers", employerRoutes)
app.use("/api/profile", profileRoutes)
app.use("/api/applicants", applicantRoutes)
app.use("/api/placements", placementRoutes)
app.use("/api/settings", settingsRoutes)
app.use("/api/activities", activitiesRoutes)

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "Server is running" })
})

// Error handling middleware
app.use(errorHandler)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

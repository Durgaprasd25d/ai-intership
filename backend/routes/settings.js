import express from "express"
import { verifyToken } from "../middleware/auth.js"

const router = express.Router()

// Get settings (admin only)
router.get("/", verifyToken, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Unauthorized" })
    }

    const settings = {
      platformName: process.env.PLATFORM_NAME || "Career Platform",
      universityName: process.env.UNIVERSITY_NAME || "BPUT",
      maintenanceMode: process.env.MAINTENANCE_MODE === "true",
      emailNotifications: process.env.EMAIL_NOTIFICATIONS !== "false",
      maxJobPostings: Number.parseInt(process.env.MAX_JOB_POSTINGS || "100"),
    }

    res.json({ success: true, settings })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Update settings (admin only)
router.put("/", verifyToken, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Unauthorized" })
    }

    // In production, save to database
    // For now, just return success
    res.json({ success: true, message: "Settings updated" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router

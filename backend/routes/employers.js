import express from "express"
import { verifyToken } from "../middleware/auth.js"
import User from "../models/User.js"

const router = express.Router()

// Get all employers (admin only)
router.get("/", verifyToken, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Unauthorized" })
    }

    const employers = await User.find({ role: "employer" })
    res.json({ success: true, employers })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Verify employer (admin only)
router.put("/:id/verify", verifyToken, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Unauthorized" })
    }

    const employer = await User.findByIdAndUpdate(req.params.id, { verified: true }, { new: true })
    res.json({ success: true, message: "Employer verified", employer })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router

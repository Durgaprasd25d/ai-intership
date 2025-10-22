import express from "express"
import { verifyToken } from "../middleware/auth.js"
import User from "../models/User.js"
import Student from "../models/Student.js"

const router = express.Router()

// Get current user profile
router.get("/", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId)
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    let profile = { ...user.toObject() }

    // If student, get additional student data
    if (user.role === "student") {
      const student = await Student.findOne({ userId: req.user.userId })
      profile = { ...profile, ...student?.toObject() }
    }

    res.json({ success: true, profile })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Update profile
router.put("/", verifyToken, async (req, res) => {
  try {
    const { name, email, phone, skills, projects, certifications, cgpa, department, rollNumber } = req.body

    // Update user info
    const user = await User.findByIdAndUpdate(req.user.userId, { name, email }, { new: true })

    // If student, update student profile
    if (req.user.role === "student") {
      const student = await Student.findOneAndUpdate(
        { userId: req.user.userId },
        { phone, skills, projects, certifications, cgpa, department, rollNumber },
        { new: true },
      )
      return res.json({
        success: true,
        message: "Profile updated",
        profile: { ...user.toObject(), ...student?.toObject() },
      })
    }

    res.json({ success: true, message: "Profile updated", profile: user })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router

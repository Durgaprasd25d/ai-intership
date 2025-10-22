import express from "express"
import { verifyToken } from "../middleware/auth.js"
import Student from "../models/Student.js"

const router = express.Router()

// Get all students (admin/placement officer only)
router.get("/", verifyToken, async (req, res) => {
  try {
    if (req.user.role !== "admin" && req.user.role !== "placement_officer") {
      return res.status(403).json({ message: "Unauthorized" })
    }

    const students = await Student.find().populate("userId", "name email")
    res.json({ success: true, students })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get student profile
router.get("/:id", verifyToken, async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.params.id }).populate("userId", "name email")
    if (!student) {
      return res.status(404).json({ message: "Student not found" })
    }
    res.json({ success: true, student })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Update student profile
router.put("/:id", verifyToken, async (req, res) => {
  try {
    if (req.user.userId !== req.params.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Unauthorized" })
    }

    const { skills, projects, certifications, cgpa, phone } = req.body

    const student = await Student.findOneAndUpdate(
      { userId: req.params.id },
      { skills, projects, certifications, cgpa, phone },
      { new: true },
    )

    res.json({ success: true, message: "Profile updated", student })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router

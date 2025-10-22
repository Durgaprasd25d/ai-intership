import express from "express"
import { authenticate } from "../middleware/auth.js"
import Student from "../models/Student.js"
import User from "../models/User.js"

const router = express.Router()

// Get student profile
router.get("/profile", authenticate, async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.userId }).populate("userId", "name email phone avatar bio")

    if (!student) {
      return res.status(404).json({ message: "Student profile not found" })
    }

    res.json({ success: true, student })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Update student profile
router.put("/profile", authenticate, async (req, res) => {
  try {
    const { name, phone, bio, avatar, department, semester, cgpa, skills, interests, linkedinProfile, githubProfile } =
      req.body

    // Update user info
    await User.findByIdAndUpdate(req.userId, {
      name,
      phone,
      bio,
      avatar,
    })

    // Update student info
    const student = await Student.findOneAndUpdate(
      { userId: req.userId },
      {
        department,
        semester,
        cgpa,
        skills,
        interests,
        linkedinProfile,
        githubProfile,
      },
      { new: true },
    ).populate("userId", "name email phone avatar bio")

    res.json({ success: true, message: "Profile updated", student })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Add certification
router.post("/certifications", authenticate, async (req, res) => {
  try {
    const { name, issuer, issueDate, expiryDate, credentialUrl } = req.body

    const student = await Student.findOneAndUpdate(
      { userId: req.userId },
      {
        $push: {
          certifications: { name, issuer, issueDate, expiryDate, credentialUrl },
        },
      },
      { new: true },
    )

    res.json({ success: true, message: "Certification added", student })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Add project
router.post("/projects", authenticate, async (req, res) => {
  try {
    const { title, description, technologies, link, startDate, endDate } = req.body

    const student = await Student.findOneAndUpdate(
      { userId: req.userId },
      {
        $push: {
          projects: { title, description, technologies, link, startDate, endDate },
        },
      },
      { new: true },
    )

    res.json({ success: true, message: "Project added", student })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Add internship
router.post("/internships", authenticate, async (req, res) => {
  try {
    const { company, position, duration, description, startDate, endDate } = req.body

    const student = await Student.findOneAndUpdate(
      { userId: req.userId },
      {
        $push: {
          internships: { company, position, duration, description, startDate, endDate },
        },
      },
      { new: true },
    )

    res.json({ success: true, message: "Internship added", student })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get all students (for admin/analytics)
router.get("/all", authenticate, async (req, res) => {
  try {
    const students = await Student.find().populate("userId", "name email")
    res.json({ success: true, students })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router

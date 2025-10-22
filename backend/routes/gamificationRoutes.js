import express from "express"
import Badge from "../models/Badge.js"
import StudentBadge from "../models/StudentBadge.js"
import StudentProgress from "../models/StudentProgress.js"
import Student from "../models/Student.js"
import jwt from "jsonwebtoken"

const router = express.Router()

const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1]
  if (!token) return res.status(401).json({ message: "No token provided" })
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.userId = decoded.userId
    req.role = decoded.role
    next()
  } catch (error) {
    res.status(401).json({ message: "Invalid token" })
  }
}

// Get all badges
router.get("/badges", verifyToken, async (req, res) => {
  try {
    const badges = await Badge.find()
    res.json({ success: true, badges })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get student badges
router.get("/my-badges", verifyToken, async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.userId })
    if (!student) return res.status(404).json({ message: "Student not found" })

    const badges = await StudentBadge.find({ studentId: student._id }).populate("badgeId")
    res.json({ success: true, badges })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Award badge to student
router.post("/award-badge", verifyToken, async (req, res) => {
  try {
    const { studentId, badgeId } = req.body

    const existingBadge = await StudentBadge.findOne({ studentId, badgeId })
    if (existingBadge) return res.status(400).json({ message: "Badge already earned" })

    const studentBadge = new StudentBadge({
      studentId,
      badgeId,
    })

    await studentBadge.save()

    // Update student progress
    const badge = await Badge.findById(badgeId)
    await StudentProgress.findOneAndUpdate({ studentId }, { $inc: { totalPoints: badge.points } }, { upsert: true })

    res.status(201).json({ success: true, message: "Badge awarded", studentBadge })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get student progress
router.get("/progress", verifyToken, async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.userId })
    if (!student) return res.status(404).json({ message: "Student not found" })

    const progress = await StudentProgress.findOne({ studentId: student._id })
    res.json({ success: true, progress })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get leaderboard
router.get("/leaderboard", verifyToken, async (req, res) => {
  try {
    const leaderboard = await StudentProgress.find()
      .sort({ totalPoints: -1 })
      .limit(10)
      .populate({
        path: "studentId",
        populate: { path: "userId", select: "name avatar" },
      })

    res.json({ success: true, leaderboard })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router

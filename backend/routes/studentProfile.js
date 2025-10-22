import express from "express"
import Student from "../models/Student.js"
import StudentProgress from "../models/StudentProgress.js"
import jwt from "jsonwebtoken"

const router = express.Router()

// Middleware to verify token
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

// Get student profile
router.get("/profile", verifyToken, async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.userId }).populate("userId", "name email phone avatar bio")
    if (!student) return res.status(404).json({ message: "Student profile not found" })
    res.json({ success: true, student })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Update student profile
router.put("/profile", verifyToken, async (req, res) => {
  try {
    const { skills, certifications, projects, internships, interests, linkedinProfile, githubProfile } = req.body
    const student = await Student.findOneAndUpdate(
      { userId: req.userId },
      {
        skills,
        certifications,
        projects,
        internships,
        interests,
        linkedinProfile,
        githubProfile,
      },
      { new: true },
    )

    // Update profile completeness
    const completeness = calculateProfileCompleteness(student)
    await StudentProgress.findOneAndUpdate(
      { studentId: student._id },
      { profileCompleteness: completeness },
      { upsert: true },
    )

    res.json({ success: true, message: "Profile updated", student })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Add skill
router.post("/skills", verifyToken, async (req, res) => {
  try {
    const { skill } = req.body
    const student = await Student.findOneAndUpdate(
      { userId: req.userId },
      { $addToSet: { skills: skill } },
      { new: true },
    )
    res.json({ success: true, message: "Skill added", student })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Add project
router.post("/projects", verifyToken, async (req, res) => {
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

// Add certification
router.post("/certifications", verifyToken, async (req, res) => {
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

// Get career readiness score
router.get("/career-readiness", verifyToken, async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.userId })
    const score = calculateCareerReadinessScore(student)
    res.json({ success: true, careerReadinessScore: score })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Helper function to calculate profile completeness
function calculateProfileCompleteness(student) {
  let completeness = 0
  if (student.skills && student.skills.length > 0) completeness += 20
  if (student.projects && student.projects.length > 0) completeness += 20
  if (student.certifications && student.certifications.length > 0) completeness += 20
  if (student.resume) completeness += 20
  if (student.linkedinProfile || student.githubProfile) completeness += 20
  return Math.min(completeness, 100)
}

// Helper function to calculate career readiness score
function calculateCareerReadinessScore(student) {
  let score = 0
  if (student.cgpa >= 7) score += 20
  if (student.skills && student.skills.length >= 5) score += 20
  if (student.projects && student.projects.length >= 2) score += 20
  if (student.certifications && student.certifications.length >= 1) score += 20
  if (student.internships && student.internships.length >= 1) score += 20
  return Math.min(score, 100)
}

export default router

import express from "express"
import Student from "../models/Student.js"
import PlacementVerification from "../models/PlacementVerification.js"
import Application from "../models/Application.js"
import Job from "../models/Job.js"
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

// Placement officer only middleware
const placementOfficerOnly = (req, res, next) => {
  if (req.role !== "placement_officer") return res.status(403).json({ message: "Placement officer access required" })
  next()
}

// Get all student profiles
router.get("/students", verifyToken, placementOfficerOnly, async (req, res) => {
  try {
    const students = await Student.find().populate("userId", "name email phone").sort({ careerReadinessScore: -1 })

    res.json({ success: true, students })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get student profile details
router.get("/students/:studentId", verifyToken, placementOfficerOnly, async (req, res) => {
  try {
    const student = await Student.findById(req.params.studentId).populate("userId", "name email phone")
    if (!student) return res.status(404).json({ message: "Student not found" })

    const applications = await Application.find({ studentId: req.params.studentId }).populate("jobId")

    res.json({ success: true, student, applications })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Verify placement
router.post("/verify-placement", verifyToken, placementOfficerOnly, async (req, res) => {
  try {
    const { studentId, jobId, documents } = req.body

    const verification = new PlacementVerification({
      studentId,
      jobId,
      placementOfficerId: req.userId,
      documents,
      status: "pending",
    })

    await verification.save()
    res.status(201).json({ success: true, message: "Placement verification initiated", verification })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Approve placement
router.put("/verify-placement/:verificationId/approve", verifyToken, placementOfficerOnly, async (req, res) => {
  try {
    const verification = await PlacementVerification.findByIdAndUpdate(
      req.params.verificationId,
      { status: "verified", verificationDate: new Date() },
      { new: true },
    )

    res.json({ success: true, message: "Placement verified", verification })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get placement statistics
router.get("/statistics", verifyToken, placementOfficerOnly, async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments()
    const placedStudents = await Application.distinct("studentId", { status: "accepted" })
    const placementRate = ((placedStudents.length / totalStudents) * 100).toFixed(2)

    const departmentStats = await Student.aggregate([
      {
        $group: {
          _id: "$department",
          totalStudents: { $sum: 1 },
        },
      },
    ])

    const statistics = {
      totalStudents,
      placedStudents: placedStudents.length,
      placementRate,
      departmentStats,
      timestamp: new Date(),
    }

    res.json({ success: true, statistics })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get placement reports
router.get("/reports", verifyToken, placementOfficerOnly, async (req, res) => {
  try {
    const applications = await Application.find({ status: "accepted" })
      .populate("studentId")
      .populate("jobId")
      .sort({ acceptedAt: -1 })

    const skillGaps = await analyzeSkillGaps()

    const reports = {
      totalPlacements: applications.length,
      placements: applications,
      skillGaps,
      generatedAt: new Date(),
    }

    res.json({ success: true, reports })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Helper function to analyze skill gaps
async function analyzeSkillGaps() {
  const students = await Student.find()
  const jobs = await Job.find()

  const skillDemand = {}
  const studentSkills = {}

  jobs.forEach((job) => {
    job.requiredSkills.forEach((skill) => {
      skillDemand[skill] = (skillDemand[skill] || 0) + 1
    })
  })

  students.forEach((student) => {
    student.skills.forEach((skill) => {
      studentSkills[skill] = (studentSkills[skill] || 0) + 1
    })
  })

  const gaps = Object.keys(skillDemand).map((skill) => ({
    skill,
    demand: skillDemand[skill],
    available: studentSkills[skill] || 0,
    gap: skillDemand[skill] - (studentSkills[skill] || 0),
  }))

  return gaps.sort((a, b) => b.gap - a.gap)
}

export default router

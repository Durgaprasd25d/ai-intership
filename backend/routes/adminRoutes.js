import express from "express"
import User from "../models/User.js"
import Employer from "../models/Employer.js"
import Student from "../models/Student.js"
import Job from "../models/Job.js"
import Application from "../models/Application.js"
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

// Admin only middleware
const adminOnly = (req, res, next) => {
  if (req.role !== "admin") return res.status(403).json({ message: "Admin access required" })
  next()
}

// Get university analytics
router.get("/analytics", verifyToken, adminOnly, async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments()
    const totalEmployers = await Employer.countDocuments()
    const totalJobs = await Job.countDocuments({ isActive: true })
    const totalApplications = await Application.countDocuments()
    const acceptedApplications = await Application.countDocuments({ status: "accepted" })

    const placementRate = ((acceptedApplications / totalApplications) * 100).toFixed(2)

    const analytics = {
      totalStudents,
      totalEmployers,
      totalJobs,
      totalApplications,
      acceptedApplications,
      placementRate,
      timestamp: new Date(),
    }

    res.json({ success: true, analytics })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get all employers
router.get("/employers", verifyToken, adminOnly, async (req, res) => {
  try {
    const employers = await Employer.find().populate("userId", "name email phone")
    res.json({ success: true, employers })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Verify employer
router.put("/employers/:employerId/verify", verifyToken, adminOnly, async (req, res) => {
  try {
    const employer = await Employer.findByIdAndUpdate(
      req.params.employerId,
      { isVerified: true, verificationDate: new Date() },
      { new: true },
    )
    res.json({ success: true, message: "Employer verified", employer })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get all users
router.get("/users", verifyToken, adminOnly, async (req, res) => {
  try {
    const users = await User.find().select("-password")
    res.json({ success: true, users })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Delete user
router.delete("/users/:userId", verifyToken, adminOnly, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.userId)
    res.json({ success: true, message: "User deleted" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get platform settings
router.get("/settings", verifyToken, adminOnly, async (req, res) => {
  try {
    const settings = {
      platformName: "Career Platform BPUT",
      supportEmail: "support@careerbput.com",
      maxJobPostingsPerMonth: 50,
      freeJobPostings: 5,
      premiumPrice: 999,
    }
    res.json({ success: true, settings })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Export analytics report
router.get("/reports/export", verifyToken, adminOnly, async (req, res) => {
  try {
    const students = await Student.find()
    const jobs = await Job.find()
    const applications = await Application.find()

    const report = {
      generatedAt: new Date(),
      totalStudents: students.length,
      totalJobs: jobs.length,
      totalApplications: applications.length,
      departmentWiseStudents: {},
      jobTypeDistribution: {},
    }

    // Department wise breakdown
    students.forEach((student) => {
      report.departmentWiseStudents[student.department] = (report.departmentWiseStudents[student.department] || 0) + 1
    })

    // Job type distribution
    jobs.forEach((job) => {
      report.jobTypeDistribution[job.jobType] = (report.jobTypeDistribution[job.jobType] || 0) + 1
    })

    res.json({ success: true, report })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router

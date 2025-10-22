import express from "express"
import Employer from "../models/Employer.js"
import Feedback from "../models/Feedback.js"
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

// Get employer profile
router.get("/profile", verifyToken, async (req, res) => {
  try {
    const employer = await Employer.findOne({ userId: req.userId }).populate("userId", "name email phone avatar")
    if (!employer) return res.status(404).json({ message: "Employer profile not found" })
    res.json({ success: true, employer })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Update employer profile
router.put("/profile", verifyToken, async (req, res) => {
  try {
    const { companyName, companyWebsite, companyLogo, industry, companySize, description, location } = req.body

    const employer = await Employer.findOneAndUpdate(
      { userId: req.userId },
      { companyName, companyWebsite, companyLogo, industry, companySize, description, location },
      { new: true },
    )

    res.json({ success: true, message: "Profile updated", employer })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get applicants for employer
router.get("/applicants", verifyToken, async (req, res) => {
  try {
    if (req.role !== "employer") return res.status(403).json({ message: "Only employers can access this" })

    const applications = await Application.find({ employerId: req.userId })
      .populate({
        path: "studentId",
        populate: { path: "userId", select: "name email phone" },
      })
      .populate("jobId", "title company")
      .sort({ appliedAt: -1 })

    res.json({ success: true, applications })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Send feedback to student
router.post("/feedback", verifyToken, async (req, res) => {
  try {
    const { toUserId, jobId, rating, comment, category } = req.body

    const feedback = new Feedback({
      fromUserId: req.userId,
      toUserId,
      jobId,
      rating,
      comment,
      category,
    })

    await feedback.save()
    res.status(201).json({ success: true, message: "Feedback sent", feedback })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get employer reports
router.get("/reports", verifyToken, async (req, res) => {
  try {
    if (req.role !== "employer") return res.status(403).json({ message: "Unauthorized" })

    const employer = await Employer.findOne({ userId: req.userId })

    const totalApplications = await Application.countDocuments({ employerId: req.userId })
    const acceptedApplications = await Application.countDocuments({ employerId: req.userId, status: "accepted" })
    const shortlistedApplications = await Application.countDocuments({ employerId: req.userId, status: "shortlisted" })

    const reports = {
      totalApplications,
      acceptedApplications,
      shortlistedApplications,
      rejectedApplications: totalApplications - acceptedApplications - shortlistedApplications,
      acceptanceRate: ((acceptedApplications / totalApplications) * 100).toFixed(2),
    }

    res.json({ success: true, reports })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router

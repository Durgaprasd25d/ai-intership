import express from "express"
import Job from "../models/Job.js"
import Application from "../models/Application.js"
import Student from "../models/Student.js"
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

// Get all jobs with filters
router.get("/", verifyToken, async (req, res) => {
  try {
    const { jobType, department, minCGPA, search } = req.query
    const filter = { isActive: true }

    if (jobType) filter.jobType = jobType
    if (department) filter.department = { $in: [department] }
    if (minCGPA) filter.minCGPA = { $lte: minCGPA }
    if (search)
      filter.$or = [{ title: { $regex: search, $options: "i" } }, { company: { $regex: search, $options: "i" } }]

    const jobs = await Job.find(filter).populate("employerId", "name email").sort({ createdAt: -1 })
    res.json({ success: true, jobs })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get job by ID
router.get("/:id", verifyToken, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate("employerId", "name email")
    if (!job) return res.status(404).json({ message: "Job not found" })
    res.json({ success: true, job })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Post job (employer only)
router.post("/", verifyToken, async (req, res) => {
  try {
    if (req.role !== "employer") return res.status(403).json({ message: "Only employers can post jobs" })

    const {
      title,
      description,
      company,
      location,
      jobType,
      salary,
      requiredSkills,
      requiredQualifications,
      department,
      minCGPA,
      duration,
      deadline,
    } = req.body

    const job = new Job({
      employerId: req.userId,
      title,
      description,
      company,
      location,
      jobType,
      salary,
      requiredSkills,
      requiredQualifications,
      department,
      minCGPA,
      duration,
      deadline,
    })

    await job.save()
    res.status(201).json({ success: true, message: "Job posted successfully", job })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Apply for job
router.post("/:id/apply", verifyToken, async (req, res) => {
  try {
    if (req.role !== "student") return res.status(403).json({ message: "Only students can apply" })

    const job = await Job.findById(req.params.id)
    if (!job) return res.status(404).json({ message: "Job not found" })

    const student = await Student.findOne({ userId: req.userId })
    if (!student) return res.status(404).json({ message: "Student profile not found" })

    // Check if already applied
    const existingApplication = await Application.findOne({ studentId: student._id, jobId: job._id })
    if (existingApplication) return res.status(400).json({ message: "Already applied for this job" })

    // Calculate match score
    const matchScore = calculateMatchScore(student, job)

    const application = new Application({
      studentId: student._id,
      jobId: job._id,
      employerId: job.employerId,
      matchScore,
    })

    await application.save()

    // Add to job applicants
    job.applicants.push({ studentId: student._id, appliedAt: new Date() })
    await job.save()

    res.status(201).json({ success: true, message: "Application submitted", application })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get student applications
router.get("/student/applications", verifyToken, async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.userId })
    if (!student) return res.status(404).json({ message: "Student not found" })

    const applications = await Application.find({ studentId: student._id })
      .populate("jobId")
      .populate("employerId", "name email")
      .sort({ appliedAt: -1 })

    res.json({ success: true, applications })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get employer job postings
router.get("/employer/jobs", verifyToken, async (req, res) => {
  try {
    if (req.role !== "employer") return res.status(403).json({ message: "Only employers can access this" })

    const jobs = await Job.find({ employerId: req.userId }).sort({ createdAt: -1 })
    res.json({ success: true, jobs })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get applicants for a job
router.get("/:jobId/applicants", verifyToken, async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId)
    if (!job) return res.status(404).json({ message: "Job not found" })

    if (job.employerId.toString() !== req.userId) return res.status(403).json({ message: "Unauthorized" })

    const applications = await Application.find({ jobId: req.params.jobId })
      .populate({
        path: "studentId",
        populate: { path: "userId", select: "name email phone" },
      })
      .sort({ matchScore: -1 })

    res.json({ success: true, applications })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Update application status
router.put("/:applicationId/status", verifyToken, async (req, res) => {
  try {
    const { status } = req.body
    const application = await Application.findById(req.params.applicationId)
    if (!application) return res.status(404).json({ message: "Application not found" })

    if (application.employerId.toString() !== req.userId) return res.status(403).json({ message: "Unauthorized" })

    application.status = status
    if (status === "shortlisted") application.shortlistedAt = new Date()
    if (status === "rejected") application.rejectedAt = new Date()
    if (status === "accepted") application.acceptedAt = new Date()

    await application.save()
    res.json({ success: true, message: "Application status updated", application })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Helper function to calculate match score
function calculateMatchScore(student, job) {
  let score = 0
  const maxScore = 100

  // CGPA match
  if (job.minCGPA && student.cgpa >= job.minCGPA) score += 20

  // Skills match
  const matchedSkills = student.skills.filter((skill) => job.requiredSkills.includes(skill)).length
  const skillScore = (matchedSkills / job.requiredSkills.length) * 30
  score += skillScore

  // Department match
  if (job.department.includes(student.department)) score += 20

  // Experience match
  if (student.internships && student.internships.length > 0) score += 15

  // Projects match
  if (student.projects && student.projects.length > 0) score += 15

  return Math.min(score, maxScore)
}

export default router

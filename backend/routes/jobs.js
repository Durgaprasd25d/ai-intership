import express from "express"
import { verifyToken } from "../middleware/auth.js"
import Job from "../models/Job.js"

const router = express.Router()

// Get all jobs
router.get("/", verifyToken, async (req, res) => {
  try {
    const jobs = await Job.find().populate("employerId", "name email")
    res.json({ success: true, jobs })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get job by ID
router.get("/:id", verifyToken, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate("employerId", "name email")
    if (!job) {
      return res.status(404).json({ message: "Job not found" })
    }
    res.json({ success: true, job })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Create job (employer only)
router.post("/", verifyToken, async (req, res) => {
  try {
    if (req.user.role !== "employer") {
      return res.status(403).json({ message: "Only employers can post jobs" })
    }

    const { title, description, requirements, location, salary, type, deadline } = req.body

    const job = new Job({
      title,
      description,
      requirements,
      location,
      salary,
      type,
      deadline,
      employerId: req.user.userId,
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
    const job = await Job.findById(req.params.id)
    if (!job) {
      return res.status(404).json({ message: "Job not found" })
    }

    if (!job.applicants.includes(req.user.userId)) {
      job.applicants.push(req.user.userId)
      await job.save()
    }

    res.json({ success: true, message: "Application submitted" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router

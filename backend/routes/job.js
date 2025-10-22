import express from "express"
import { authenticate, authorize } from "../middleware/auth.js"
import Job from "../models/Job.js"
import Student from "../models/Student.js"

const router = express.Router()

// Create job posting
router.post("/", authenticate, authorize("employer", "admin"), async (req, res) => {
  try {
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

// Get all jobs
router.get("/", async (req, res) => {
  try {
    const { jobType, department, search } = req.query
    const filter = { isActive: true }

    if (jobType) filter.jobType = jobType
    if (department) filter.department = department
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { company: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ]
    }

    const jobs = await Job.find(filter).populate("employerId", "name email")
    res.json({ success: true, jobs })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get single job
router.get("/:id", async (req, res) => {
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

// Apply for job
router.post("/:id/apply", authenticate, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
    if (!job) {
      return res.status(404).json({ message: "Job not found" })
    }

    const alreadyApplied = job.applicants.some((app) => app.studentId.toString() === req.userId)
    if (alreadyApplied) {
      return res.status(400).json({ message: "Already applied for this job" })
    }

    job.applicants.push({
      studentId: req.userId,
      appliedAt: new Date(),
    })

    await job.save()

    // Add to student's applied jobs
    await Student.findOneAndUpdate(
      { userId: req.userId },
      {
        $push: {
          appliedJobs: {
            jobId: job._id,
            appliedAt: new Date(),
          },
        },
      },
    )

    res.json({ success: true, message: "Applied successfully" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Save job
router.post("/:id/save", authenticate, async (req, res) => {
  try {
    const student = await Student.findOneAndUpdate(
      { userId: req.userId },
      { $addToSet: { savedJobs: req.params.id } },
      { new: true },
    )

    res.json({ success: true, message: "Job saved", student })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get saved jobs
router.get("/saved/list", authenticate, async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.userId })
    const jobs = await Job.find({ _id: { $in: student.savedJobs } })
    res.json({ success: true, jobs })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router

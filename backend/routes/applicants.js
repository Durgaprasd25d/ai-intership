import express from "express"
import { verifyToken } from "../middleware/auth.js"
import Job from "../models/Job.js"
import User from "../models/User.js"
import Student from "../models/Student.js"

const router = express.Router()

// Get applicants for employer's jobs
router.get("/", verifyToken, async (req, res) => {
  try {
    if (req.user.role !== "employer") {
      return res.status(403).json({ message: "Only employers can view applicants" })
    }

    const jobs = await Job.find({ employerId: req.user.userId }).populate("applicants")

    const applicants = []
    for (const job of jobs) {
      for (const applicantId of job.applicants) {
        const user = await User.findById(applicantId)
        const student = await Student.findOne({ userId: applicantId })
        applicants.push({
          studentName: user?.name,
          email: user?.email,
          jobTitle: job.title,
          jobId: job._id,
          phone: student?.phone,
          coverLetter: student?.coverLetter || "No cover letter provided",
        })
      }
    }

    res.json({ success: true, applicants })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router

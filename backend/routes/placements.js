import express from "express"
import { verifyToken } from "../middleware/auth.js"
import Job from "../models/Job.js"
import User from "../models/User.js"

const router = express.Router()

// Get all placements (placement officer only)
router.get("/", verifyToken, async (req, res) => {
  try {
    if (req.user.role !== "placement_officer" && req.user.role !== "admin") {
      return res.status(403).json({ message: "Unauthorized" })
    }

    const jobs = await Job.find({ status: "active" }).populate("applicants")

    const placements = []
    for (const job of jobs) {
      for (const applicantId of job.applicants) {
        const user = await User.findById(applicantId)
        placements.push({
          studentName: user?.name,
          jobTitle: job.title,
          company: job.company,
          jobType: job.type,
          joinDate: job.joinDate || "TBD",
          verified: job.verified || false,
          jobId: job._id,
          studentId: applicantId,
        })
      }
    }

    res.json({ success: true, placements })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Verify placement
router.put("/:id/verify", verifyToken, async (req, res) => {
  try {
    if (req.user.role !== "placement_officer" && req.user.role !== "admin") {
      return res.status(403).json({ message: "Unauthorized" })
    }

    const job = await Job.findByIdAndUpdate(req.params.id, { verified: true }, { new: true })
    res.json({ success: true, message: "Placement verified", job })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router

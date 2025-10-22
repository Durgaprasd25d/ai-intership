import mongoose from "mongoose"

const applicationSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },
    employerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["applied", "shortlisted", "rejected", "accepted", "withdrawn"],
      default: "applied",
    },
    appliedAt: {
      type: Date,
      default: Date.now,
    },
    shortlistedAt: Date,
    rejectedAt: Date,
    acceptedAt: Date,
    feedback: String,
    interviewScheduled: Date,
    interviewFeedback: String,
    matchScore: Number,
  },
  { timestamps: true },
)

export default mongoose.model("Application", applicationSchema)

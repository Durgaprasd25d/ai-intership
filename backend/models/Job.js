import mongoose from "mongoose"

const jobSchema = new mongoose.Schema(
  {
    employerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: String,
    company: String,
    location: String,
    jobType: {
      type: String,
      enum: ["internship", "full-time", "part-time", "contract"],
      required: true,
    },
    salary: {
      min: Number,
      max: Number,
      currency: String,
    },
    requiredSkills: [String],
    requiredQualifications: [String],
    department: [String],
    minCGPA: Number,
    duration: String,
    deadline: Date,
    applicants: [
      {
        studentId: mongoose.Schema.Types.ObjectId,
        appliedAt: Date,
        status: {
          type: String,
          enum: ["applied", "shortlisted", "rejected", "accepted"],
          default: "applied",
        },
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

export default mongoose.model("Job", jobSchema)

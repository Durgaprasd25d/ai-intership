import mongoose from "mongoose"

const badgeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    description: String,
    icon: String,
    criteria: {
      type: String,
      enum: [
        "profile_complete",
        "first_job_apply",
        "five_jobs_apply",
        "job_accepted",
        "skill_verified",
        "project_added",
      ],
    },
    points: {
      type: Number,
      default: 10,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

export default mongoose.model("Badge", badgeSchema)

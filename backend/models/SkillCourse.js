import mongoose from "mongoose"

const skillCourseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: String,
    skill: {
      type: String,
      required: true,
    },
    provider: String,
    level: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
    },
    duration: String,
    link: String,
    isFree: Boolean,
    cost: Number,
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

export default mongoose.model("SkillCourse", skillCourseSchema)

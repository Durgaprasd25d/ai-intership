import mongoose from "mongoose"

const feedbackSchema = new mongoose.Schema(
  {
    fromUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    toUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
    comment: String,
    category: {
      type: String,
      enum: ["technical_skills", "communication", "attitude", "experience", "overall"],
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

export default mongoose.model("Feedback", feedbackSchema)

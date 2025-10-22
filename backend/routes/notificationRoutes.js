import express from "express"
import Notification from "../models/Notification.js"
import jwt from "jsonwebtoken"

const router = express.Router()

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

// Get notifications
router.get("/", verifyToken, async (req, res) => {
  try {
    const notifications = await Notification.find({ recipientId: req.userId })
      .populate("senderId", "name avatar")
      .sort({ createdAt: -1 })
      .limit(20)

    res.json({ success: true, notifications })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Mark notification as read
router.put("/:notificationId/read", verifyToken, async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.notificationId,
      { isRead: true },
      { new: true },
    )

    res.json({ success: true, notification })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Create notification
router.post("/", verifyToken, async (req, res) => {
  try {
    const { recipientId, type, title, message, relatedId } = req.body

    const notification = new Notification({
      recipientId,
      senderId: req.userId,
      type,
      title,
      message,
      relatedId,
    })

    await notification.save()
    res.status(201).json({ success: true, notification })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get unread count
router.get("/unread/count", verifyToken, async (req, res) => {
  try {
    const count = await Notification.countDocuments({ recipientId: req.userId, isRead: false })
    res.json({ success: true, unreadCount: count })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router

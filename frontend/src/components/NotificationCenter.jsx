
import React from "react"
import { useState, useEffect } from "react"
import { Bell, X } from "lucide-react"

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [showPanel, setShowPanel] = useState(false)

  useEffect(() => {
    fetchNotifications()
    const interval = setInterval(fetchNotifications, 30000) // Poll every 30 seconds
    return () => clearInterval(interval)
  }, [])

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/notifications`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      setNotifications(data.notifications || [])

      const unread = data.notifications?.filter((n) => !n.isRead).length || 0
      setUnreadCount(unread)
    } catch (error) {
      console.error("Error fetching notifications:", error)
    }
  }

  const markAsRead = async (notificationId) => {
    try {
      const token = localStorage.getItem("token")
      await fetch(`${import.meta.env.VITE_API_URL}/notifications/${notificationId}/read`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
      })
      fetchNotifications()
    } catch (error) {
      console.error("Error marking notification as read:", error)
    }
  }

  const getNotificationIcon = (type) => {
    const icons = {
      job_application: "📋",
      job_accepted: "✅",
      job_rejected: "❌",
      feedback: "💬",
      message: "📧",
      badge_earned: "🏆",
      profile_update: "👤",
    }
    return icons[type] || "📢"
  }

  return (
    <div className="relative">
      {/* Bell Icon */}
      <button
        onClick={() => setShowPanel(!showPanel)}
        className="relative p-2 hover:bg-neutral-100 rounded-lg transition-colors"
      >
        <Bell size={24} className="text-neutral-700" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Notification Panel */}
      {showPanel && (
        <div className="absolute right-0 top-12 w-96 bg-white rounded-xl shadow-xl z-50 animate-fade-in">
          <div className="p-4 border-b border-neutral-200 flex items-center justify-between">
            <h3 className="font-bold text-neutral-900">Notifications</h3>
            <button onClick={() => setShowPanel(false)} className="p-1 hover:bg-neutral-100 rounded">
              <X size={20} />
            </button>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.map((notification) => (
                <div
                  key={notification._id}
                  className={`p-4 border-b border-neutral-100 hover:bg-neutral-50 transition-colors cursor-pointer ${
                    !notification.isRead ? "bg-blue-50" : ""
                  }`}
                  onClick={() => markAsRead(notification._id)}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{getNotificationIcon(notification.type)}</span>
                    <div className="flex-1">
                      <p className="font-bold text-neutral-900 text-sm">{notification.title}</p>
                      <p className="text-neutral-600 text-sm mt-1">{notification.message}</p>
                      <p className="text-neutral-500 text-xs mt-2">
                        {new Date(notification.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    {!notification.isRead && <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>}
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-neutral-600">
                <p>No notifications yet</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

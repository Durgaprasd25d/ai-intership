import { useState } from "react";
import ActivityLogger from "../components/activity/ActivityLogger";
import ActivityChart from "../components/dashboard/ActivityChart";

export default function FitnessActivities() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [activeTab, setActiveTab] = useState("log");

  const handleActivityLogged = () => {
    // Refresh the chart when a new activity is logged
    setRefreshKey((prev) => prev + 1);
    // Switch to dashboard tab to show the new data
    setActiveTab("dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Fitness Activities
          </h1>
          <p className="text-gray-600">
            Track your workouts and monitor your progress
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab("log")}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === "log"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Log Activity
            </button>
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === "dashboard"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Dashboard
            </button>
          </nav>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {activeTab === "log" && (
            <div className="max-w-2xl">
              <ActivityLogger onActivityLogged={handleActivityLogged} />
            </div>
          )}

          {activeTab === "dashboard" && (
            <ActivityChart key={refreshKey} period="week" />
          )}
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function ActivityChart({ period = "week" }) {
  const [stats, setStats] = useState(null);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [period]);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");
      
      // Fetch statistics
      const statsResponse = await fetch(
        `http://localhost:5000/api/activities/stats?period=${period}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const statsData = await statsResponse.json();
      
      // Fetch recent activities
      const activitiesResponse = await fetch(
        `http://localhost:5000/api/activities?limit=30`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const activitiesData = await activitiesResponse.json();

      setStats(statsData.data);
      setActivities(activitiesData.data);
    } catch (error) {
      console.error("Error fetching activity data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading activity data...</div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center text-gray-500 py-8">
        No activity data available
      </div>
    );
  }

  // Prepare chart data - group by date
  const chartData = activities.reduce((acc, activity) => {
    const date = new Date(activity.date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    
    const existing = acc.find((item) => item.date === date);
    if (existing) {
      existing.calories += activity.calories;
      existing.duration += activity.duration;
    } else {
      acc.push({
        date,
        calories: activity.calories,
        duration: activity.duration,
      });
    }
    return acc;
  }, []);

  // Reverse to show oldest to newest
  chartData.reverse();

  // Prepare activity breakdown data
  const breakdownData = Object.entries(stats.activityBreakdown || {}).map(
    ([type, data]) => ({
      type: type.charAt(0).toUpperCase() + type.slice(1),
      count: data.count,
      duration: data.totalDuration,
      calories: data.totalCalories,
    })
  );

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
          <div className="text-sm opacity-90 mb-1">Total Activities</div>
          <div className="text-3xl font-bold">{stats.totalActivities}</div>
        </div>
        
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white">
          <div className="text-sm opacity-90 mb-1">Total Duration</div>
          <div className="text-3xl font-bold">
            {Math.round(stats.totalDuration / 60)}
            <span className="text-lg ml-1">hrs</span>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-6 text-white">
          <div className="text-sm opacity-90 mb-1">Calories Burned</div>
          <div className="text-3xl font-bold">
            {stats.totalCalories.toLocaleString()}
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white">
          <div className="text-sm opacity-90 mb-1">Distance</div>
          <div className="text-3xl font-bold">
            {stats.totalDistance.toFixed(1)}
            <span className="text-lg ml-1">km</span>
          </div>
        </div>
      </div>

      {/* Calories & Duration Chart */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Activity Trends
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" stroke="#6b7280" />
            <YAxis yAxisId="left" stroke="#6b7280" />
            <YAxis yAxisId="right" orientation="right" stroke="#6b7280" />
            <Tooltip />
            <Legend />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="calories"
              stroke="#f97316"
              strokeWidth={2}
              name="Calories"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="duration"
              stroke="#3b82f6"
              strokeWidth={2}
              name="Duration (min)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Activity Breakdown */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Activity Breakdown
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={breakdownData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="type" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#3b82f6" name="Count" />
            <Bar dataKey="duration" fill="#10b981" name="Duration (min)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Daily Averages */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Daily Averages
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Duration</div>
            <div className="text-2xl font-bold text-blue-600">
              {stats.dailyAverage.duration} min
            </div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Calories</div>
            <div className="text-2xl font-bold text-orange-600">
              {stats.dailyAverage.calories} kcal
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React from "react"
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router"

import { AuthProvider } from "./context/AuthContext"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import ProtectedRoute from "./components/ProtectedRoute"

// Public Pages
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import NotFound from "./pages/NotFound"

// Student Pages
import StudentDashboard from "./pages/student/StudentDashboard"
import StudentProfile from "./pages/student/StudentProfile"
import CareerReadiness from "./pages/student/CareerReadiness"
import CareerRecommendations from "./pages/student/CareerRecommendations"
import JobPortal from "./pages/student/JobPortal"
import JobDetails from "./pages/student/JobDetails"
import SkillEnhancement from "./pages/student/SkillEnhancement"
import StudentReports from "./pages/student/StudentReports"

// Employer Pages
import EmployerDashboard from "./pages/employer/EmployerDashboard"
import PostJob from "./pages/employer/PostJob"
import Applicants from "./pages/employer/Applicants"
import EmployerReports from "./pages/employer/EmployerReports"

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard"
import UniversityAnalytics from "./pages/admin/UniversityAnalytics"
import EmployerManagement from "./pages/admin/EmployerManagement"
import AdminSettings from "./pages/admin/AdminSettings"

// Placement Officer Pages
import PlacementDashboard from "./pages/placement/PlacementDashboard"
import StudentProfiles from "./pages/placement/StudentProfiles"
import JobVerification from "./pages/placement/JobVerification"
import PlacementReports from "./pages/placement/PlacementReports"

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-neutral-50">
          <Navbar />

          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Student Routes */}
              <Route
                path="/student-dashboard"
                element={
                  <ProtectedRoute requiredRole="student">
                    <StudentDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <StudentProfile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/career-readiness"
                element={
                  <ProtectedRoute requiredRole="student">
                    <CareerReadiness />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/recommendations"
                element={
                  <ProtectedRoute requiredRole="student">
                    <CareerRecommendations />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/jobs"
                element={
                  <ProtectedRoute requiredRole="student">
                    <JobPortal />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/jobs/:id"
                element={
                  <ProtectedRoute requiredRole="student">
                    <JobDetails />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/skill-enhancement"
                element={
                  <ProtectedRoute requiredRole="student">
                    <SkillEnhancement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student-reports"
                element={
                  <ProtectedRoute requiredRole="student">
                    <StudentReports />
                  </ProtectedRoute>
                }
              />

              {/* Employer Routes */}
              <Route
                path="/employer-dashboard"
                element={
                  <ProtectedRoute requiredRole="employer">
                    <EmployerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/post-job"
                element={
                  <ProtectedRoute requiredRole="employer">
                    <PostJob />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/applicants"
                element={
                  <ProtectedRoute requiredRole="employer">
                    <Applicants />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/employer-reports"
                element={
                  <ProtectedRoute requiredRole="employer">
                    <EmployerReports />
                  </ProtectedRoute>
                }
              />

              {/* Admin Routes */}
              <Route
                path="/admin-dashboard"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/university-analytics"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <UniversityAnalytics />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/employer-management"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <EmployerManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin-settings"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <AdminSettings />
                  </ProtectedRoute>
                }
              />

              {/* Placement Officer Routes */}
              <Route
                path="/placement-dashboard"
                element={
                  <ProtectedRoute requiredRole="placement_officer">
                    <PlacementDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student-profiles"
                element={
                  <ProtectedRoute requiredRole="placement_officer">
                    <StudentProfiles />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/job-verification"
                element={
                  <ProtectedRoute requiredRole="placement_officer">
                    <JobVerification />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/placement-reports"
                element={
                  <ProtectedRoute requiredRole="placement_officer">
                    <PlacementReports />
                  </ProtectedRoute>
                }
              />

              {/* Catch all */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App

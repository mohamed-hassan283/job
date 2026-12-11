
import { Navigate, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import JobListings from "./pages/JobListings";
import JobDetails from "./pages/JobDetails";
import JobSeekerDashboard from "./pages/JobSeekerDashboard";
import EmployerDashboard from "./pages/EmployerDashboard";
import AICareerHelper from "./pages/AICareerHelper";
import LoginRegistration from "./pages/LoginRegistration";
import ProfileSettings from "./pages/ProfileSettings";

import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/jobs" element={<JobListings />} />
      <Route path="/jobs/:id" element={<JobDetails />} />
      <Route path="/job-details" element={<JobDetails />} />
      <Route path="/auth" element={<LoginRegistration />} />

      {/* Protected Job Seeker Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={["jobSeeker"]}>
            <JobSeekerDashboard />
          </ProtectedRoute>
        }
      />

      {/* Protected Employer Routes */}
      <Route
        path="/employer"
        element={
          <ProtectedRoute allowedRoles={["employer"]}>
            <EmployerDashboard />
          </ProtectedRoute>
        }
      />

      {/* Protected AI Helper */}
      <Route
        path="/ai-helper"
        element={
          <ProtectedRoute>
            <AICareerHelper />
          </ProtectedRoute>
        }
      />

      {/* Protected Profile */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfileSettings />
          </ProtectedRoute>
        }
      />

      {/* Unknown Routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

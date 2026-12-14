
import { Navigate, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import JobListings from "./pages/JobListings";
import JobDetails from "./pages/JobDetails";
import JobSeekerDashboard from "./pages/JobSeekerDashboard";
import EmployerDashboard from "./pages/EmployerDashboard";
import AICareerHelper from "./pages/AICareerHelper";
import Login from "./pages/Login";
import Register from "./pages/Register";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      {/* Public pages */}
      <Route path="/" element={<Home />} />

      <Route path="/jobs" element={<JobListings />} />

      <Route path="/jobs/:id" element={<JobDetails />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      {/* Pages requiring login */}
      <Route element={<ProtectedRoute />}>
        <Route
          path="/ai-career-helper"
          element={<AICareerHelper />}
        />
      </Route>

      {/* Job Seeker pages */}
      <Route
        element={
          <ProtectedRoute allowedRoles={["jobseeker"]} />
        }
      >
        <Route
          path="/job-seeker-dashboard"
          element={<JobSeekerDashboard />}
        />
      </Route>

      {/* Employer pages */}
      <Route
        element={
          <ProtectedRoute allowedRoles={["employer"]} />
        }
      >
        <Route
          path="/employer-dashboard"
          element={<EmployerDashboard />}
        />
      </Route>

      {/* Unknown routes */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}

export default App;


import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ allowedRoles }) {
  const {
    user,
    userData,
    role,
    loading,
    error,
  } = useAuth();

  const location = useLocation();

  // 1. Wait for Firebase authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-green-700 mx-auto mb-4"></div>

          <p className="text-lg font-semibold text-gray-700">
            Checking authentication...
          </p>
        </div>
      </div>
    );
  }

  // 2. Redirect users who are not logged in
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // 3. Check whether the user's Firestore profile exists
  if (!userData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white shadow-md rounded-xl p-8 max-w-md w-full text-center">
          <h2 className="text-xl font-bold text-gray-800 mb-3">
            Profile Not Available
          </h2>

          <p className="text-gray-600 mb-4">
            Your account is authenticated, but your JobConnect
            profile could  be loaded.
          </p>

          {error && (
            <p className="text-sm text-red-600 mb-4">
              {error}
            </p>
          )}

          <p className="text-sm text-gray-500">
            Please contact support or check your registration.
          </p>
        </div>
      </div>
    );
  }

  // 4. Check user permissions
  if (
    allowedRoles &&
    !allowedRoles.map((item) => item.toLowerCase()).includes(role)
  ) {
    return <Navigate to="/" replace />;
  }

  // 5. Allow access
  return <Outlet />;
}

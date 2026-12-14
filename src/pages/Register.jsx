
import { useState } from "react";

import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

import { auth, db } from "../firebase/firebase";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("jobseeker");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      // Validate user information
      if (name.trim().length < 2) {
        throw new Error("Please enter your full name.");
      }

      if (password.length < 6) {
        throw new Error("Password must contain at least 6 characters.");
      }

      const cleanEmail = email.trim().toLowerCase();

      // Create Firebase Authentication account
      const result = await createUserWithEmailAndPassword(
        auth,
        cleanEmail,
        password
      );

      // Save user profile in Firestore
      await setDoc(doc(db, "users", result.user.uid), {
        uid: result.user.uid,
        name: name.trim(),
        email: cleanEmail,
        role: role,
        createdAt: new Date().toISOString(),
      });

      // Redirect according to user role
      if (role === "jobseeker") {
        navigate("/job-seeker/dashboard", {
          replace: true,
        });
      } else {
        navigate("/employer/dashboard", {
          replace: true,
        });
      }

    } catch (error) {
      console.error(
        "Registration error:",
        error.code,
        error.message
      );

      // Display understandable Firebase errors
      switch (error.code) {
        case "auth/email-already-in-use":
          setError("This email already has an account. Please sign in.");
          break;

        case "auth/invalid-email":
          setError("Please enter a valid email address.");
          break;

        case "auth/weak-password":
          setError("Your password is too weak. Use at least 6 characters.");
          break;

        case "auth/operation-not-allowed":
          setError("Email and password authentication is not enabled in Firebase.");
          break;

        case "permission-denied":
          setError("Unable to save your profile. Check your Firestore security rules.");
          break;

        default:
          setError(error.message || "Registration failed. Please try again.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <form
        onSubmit={handleRegister}
        className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
      >

        <h1 className="text-2xl font-bold mb-2 text-gray-900">
          Create JobConnect Account
        </h1>

        <p className="text-gray-500 mb-6">
          Join JobConnect and discover new career opportunities.
        </p>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Full Name */}
        <label className="block mb-2 font-medium">
          Full Name
        </label>

        <input
          type="text"
          placeholder="Enter your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full border p-3 rounded mb-4"
        />

        {/* Email */}
        <label className="block mb-2 font-medium">
          Email Address
        </label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full border p-3 rounded mb-4"
        />

        {/* Password */}
        <label className="block mb-2 font-medium">
          Password
        </label>

        <input
          type="password"
          placeholder="Minimum 6 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          required
          className="w-full border p-3 rounded mb-4"
        />

        {/* Account Role */}
        <label className="block mb-2 font-medium">
          Register As
        </label>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full border p-3 rounded mb-5"
        >
          <option value="jobseeker">
            Job Seeker
          </option>

          <option value="employer">
            Employer
          </option>
        </select>

        {/* Register Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-700 hover:bg-green-800 disabled:bg-gray-400 text-white p-3 rounded-lg font-semibold"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        <p className="text-center mt-5 text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-green-700 font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>

      </form>
    </div>
  );
}

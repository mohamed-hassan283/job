
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";

import { useAuth } from "../context/AuthContext";
import { auth } from "../firebase/firebase";

export default function Navbar({
  variant = "default",
  onOpenPostModal,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const { user, userData, role } = useAuth();

  const navigate = useNavigate();

  // Navigation link styling
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "font-semibold text-sm text-primary border-b-2 border-primary py-5"
      : "text-sm text-on-surface-variant hover:text-primary py-5 transition-colors";

  // Close mobile menu after navigation
  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  // Logout user
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setMobileOpen(false);
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-16 gap-4">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0"
            onClick={closeMobileMenu}
          >
            <span className="w-9 h-9 rounded bg-primary text-on-primary flex items-center justify-center">
              <span
                className="material-symbols-outlined text-xl"
                aria-hidden="true"
              >
                work
              </span>
            </span>

            <span className="font-headline text-lg font-semibold text-on-surface">
              JobConnect
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-6"
          >
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            <NavLink to="/jobs" className={navLinkClass}>
              Find Jobs
            </NavLink>

            {user && role === "jobseeker" && (
              <NavLink
                to="/job-seeker-dashboard"
                className={navLinkClass}
              >
                Applications
              </NavLink>
            )}

            {user && (
              <NavLink
                to="/ai-career-helper"
                className={navLinkClass}
              >
                AI Career Helper
              </NavLink>
            )}

            {user && role === "employer" && (
              <NavLink
                to="/employer-dashboard"
                className={navLinkClass}
              >
                Employer Portal
              </NavLink>
            )}
          </nav>

          {/* Desktop account actions */}
          <div className="hidden md:flex items-center gap-3 shrink-0">

            {!user ? (
              <>
                <Link
                  to="/login"
                  className="inline-flex items-center px-4 py-2 rounded text-on-surface-variant hover:text-primary text-sm font-semibold"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="inline-flex items-center px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-sm font-semibold"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <span className="text-sm font-semibold text-on-surface">
                  {userData?.fullName || user.email}
                </span>

                {variant === "employer" && role === "employer" && (
                  <button
                    type="button"
                    onClick={onOpenPostModal}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-sm font-semibold"
                  >
                    <span className="material-symbols-outlined text-base">
                      add
                    </span>
                    Post a Job
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-4 py-2 rounded border border-outline-variant text-sm font-semibold text-on-surface-variant hover:text-primary"
                >
                  Logout
                </button>
              </>
            )}

          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant text-on-surface hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>

        </div>

        {/* Mobile navigation */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-outline-variant py-4 space-y-2">

            <Link
              to="/"
              onClick={closeMobileMenu}
              className="block px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container-low text-sm"
            >
              Home
            </Link>

            <Link
              to="/jobs"
              onClick={closeMobileMenu}
              className="block px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container-low text-sm"
            >
              Find Jobs
            </Link>

            {user && role === "jobseeker" && (
              <Link
                to="/job-seeker-dashboard"
                onClick={closeMobileMenu}
                className="block px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container-low text-sm"
              >
                Applications
              </Link>
            )}

            {user && (
              <Link
                to="/ai-career-helper"
                onClick={closeMobileMenu}
                className="block px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container-low text-sm"
              >
                AI Career Helper
              </Link>
            )}

            {user && role === "employer" && (
              <Link
                to="/employer-dashboard"
                onClick={closeMobileMenu}
                className="block px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container-low text-sm"
              >
                Employer Portal
              </Link>
            )}

            <div className="border-t border-outline-variant pt-3 mt-3">

              {!user ? (
                <>
                  <Link
                    to="/login"
                    onClick={closeMobileMenu}
                    className="block px-3 py-2 text-sm text-on-surface-variant"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMobileMenu}
                    className="block px-3 py-2 text-sm font-semibold text-primary"
                  >
                    Register
                  </Link>
                </>
              ) : (
                <>
                  <p className="px-3 py-2 text-sm font-semibold text-on-surface">
                    {userData?.fullName || user.email}
                  </p>

                  {variant === "employer" && role === "employer" && (
                    <button
                      type="button"
                      onClick={() => {
                        closeMobileMenu();
                        onOpenPostModal?.();
                      }}
                      className="block w-full text-left px-3 py-2 text-sm text-primary font-semibold"
                    >
                      Post a Job
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="block w-full text-left px-3 py-2 text-sm text-red-600 font-semibold"
                  >
                    Logout
                  </button>
                </>
              )}

            </div>
          </div>
        )}

      </div>
    </header>
  );
}

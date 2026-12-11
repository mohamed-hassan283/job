import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar({ variant = "default", onOpenPostModal }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "font-semibold text-sm text-primary border-b-2 border-primary py-5"
      : "text-sm text-on-surface-variant hover:text-primary py-5 transition-colors";

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <span className="w-9 h-9 rounded bg-primary text-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                work
              </span>
            </span>
            <span className="font-headline text-lg font-semibold text-on-surface">
              JobConnect
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/jobs" className={navLinkClass}>
              Find Jobs
            </NavLink>
            <NavLink to="/dashboard#saved" className={navLinkClass}>
              Saved Jobs
            </NavLink>
            <NavLink to="/dashboard" end className={navLinkClass}>
              Applications
            </NavLink>
            <NavLink to="/ai-helper" className={navLinkClass}>
              AI Career Helper
            </NavLink>
            <NavLink to="/employer" className={navLinkClass}>
              Employer Portal
            </NavLink>
          </nav>

          {variant === "profile" ? (
            <div className="hidden md:flex items-center gap-3 shrink-0">
              <Link
                to="/profile"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-outline-variant hover:border-primary transition-colors"
              >
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrA_ggqVC_Y6QfuP4P1iqmYf3yiD2RYR6tBKEemvqXyRJ_hdkD7d5nt-xbXxUwZAU0yHcRqoonLp0T4Wandd8d5gjg122Qo7tw9L-1dUjceQAykCkbL63wt7VCjRvHIvAtYruQWcAN5pBX1tre5hbe-IhOfSDVhSLzyG5kd0H-XXjz2XrOM8p6aQKmyJvs5Pe2gAxbeKCM3D754MFYgUROzmDbstXusIiiKkgdxNkYAOZkxByvIcg0eT"
                  alt="Wanjiku Kamau"
                  className="w-7 h-7 rounded-full object-cover"
                />
                <span className="text-xs font-semibold text-on-surface">Wanjiku Kamau</span>
              </Link>
            </div>
          ) : variant === "employer" ? (
            <div className="hidden md:flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenPostModal}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary transition-colors text-sm font-semibold"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  add
                </span>
                <span>Post a Job</span>
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-3 shrink-0">
              <Link
                to="/employer#post-job"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-surface border border-primary text-primary hover:bg-surface-container-low transition-colors text-sm font-semibold"
              >
                Post a Job
              </Link>
              <Link
                to="/auth"
                className="inline-flex items-center justify-center px-4 py-2 rounded text-on-surface-variant hover:text-primary transition-colors text-sm font-semibold"
              >
                Login
              </Link>
              <Link
                to="/auth#register"
                className="inline-flex items-center justify-center px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary transition-colors text-sm font-semibold"
              >
                Register
              </Link>
            </div>
          )}

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant text-on-surface hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              menu
            </span>
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-outline-variant py-4 space-y-2">
            <Link to="/" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container-low text-sm">
              Home
            </Link>
            <Link to="/jobs" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container-low text-sm">
              Find Jobs
            </Link>
            <Link to="/dashboard#saved" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container-low text-sm">
              Saved Jobs
            </Link>
            <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container-low text-sm">
              Applications
            </Link>
            <Link to="/ai-helper" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container-low text-sm">
              AI Career Helper
            </Link>
            <Link to="/employer" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container-low text-sm">
              Employer Portal
            </Link>
            <Link to="/login">Login</Link>
            
          </div>
        )}
      </div>
    </header>
  );
}
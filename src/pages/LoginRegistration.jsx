import { useState } from "react";
import { Link } from "react-router-dom";

export default function LoginRegistration() {
  const [mode, setMode] = useState("login");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [emailErr, setEmailErr] = useState(false);
  const [passErr, setPassErr] = useState(false);
  const [role, setRole] = useState("seeker");

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setEmailErr(!loginEmail.trim().includes("@"));
    setPassErr(loginPassword.length < 8);
  };

  return (
    <div className="bg-surface-container-low text-on-surface min-h-screen flex flex-col">
      <header className="bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded bg-primary text-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                work
              </span>
            </span>
            <span className="font-headline text-lg font-semibold text-on-surface">
              JobConnect
            </span>
          </Link>
          <Link to="/" className="text-sm font-semibold text-primary hover:underline">
            Back to Home
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-surface border border-outline-variant rounded-xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          <div
            className="grid grid-cols-2 gap-2 p-1 rounded bg-surface-container-low border border-outline-variant"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "login"}
              onClick={() => setMode("login")}
              className={
                mode === "login"
                  ? "py-2 rounded bg-primary text-on-primary text-sm font-semibold"
                  : "py-2 rounded text-on-surface-variant hover:text-primary text-sm font-semibold"
              }
            >
              Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "register"}
              onClick={() => setMode("register")}
              className={
                mode === "register"
                  ? "py-2 rounded bg-primary text-on-primary text-sm font-semibold"
                  : "py-2 rounded text-on-surface-variant hover:text-primary text-sm font-semibold"
              }
            >
              Register
            </button>
          </div>

          {mode === "login" ? (
            <form onSubmit={handleLoginSubmit} noValidate className="flex flex-col gap-4">
              <div>
                <h1 className="font-headline text-2xl font-bold text-on-surface">
                  Welcome back
                </h1>
                <p className="text-sm text-on-surface-variant mt-1">
                  Sign in to manage your applications or vacancies.
                </p>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-on-surface">
                  Email Address <span className="text-error">*</span>
                </span>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="wanjiku@students.uonbi.ac.ke"
                  className="rounded border border-outline-variant px-3.5 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                />
                {emailErr && (
                  <span role="alert" className="text-xs text-error">
                    Enter a valid email address.
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-on-surface">
                    Password <span className="text-error">*</span>
                  </span>
                  <a href="#reset" className="text-xs text-primary hover:underline">
                    Forgot password?
                  </a>
                </div>
                <div className="relative flex items-center">
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded border border-outline-variant px-3.5 py-2.5 pr-10 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((prev) => !prev)}
                    aria-label="Show password"
                    className="absolute right-3 text-on-surface-variant hover:text-primary"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      {showPass ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
                {passErr && (
                  <span role="alert" className="text-xs text-error">
                    Password must be at least 8 characters.
                  </span>
                )}
              </label>

              <button
                type="submit"
                className="w-full py-2.5 rounded bg-primary text-on-primary hover:bg-secondary text-sm font-semibold mt-2"
              >
                Sign In
              </button>
            </form>
          ) : (
            <form onSubmit={(e) => e.preventDefault()} noValidate className="flex flex-col gap-4">
              <div>
                <h1 className="font-headline text-2xl font-bold text-on-surface">
                  Create your account
                </h1>
                <p className="text-sm text-on-surface-variant mt-1">
                  Join Kenyan students, graduates, and verified employers.
                </p>
              </div>

              <fieldset className="flex flex-col gap-1.5">
                <legend className="text-xs font-semibold text-on-surface mb-1">
                  I am registering as <span className="text-error">*</span>
                </legend>
                <div className="grid grid-cols-2 gap-3">
                  <label
                    className={
                      role === "seeker"
                        ? "flex items-center gap-2 p-3 rounded border border-primary bg-surface-container-low cursor-pointer"
                        : "flex items-center gap-2 p-3 rounded border border-outline-variant cursor-pointer"
                    }
                  >
                    <input
                      type="radio"
                      name="role"
                      value="seeker"
                      checked={role === "seeker"}
                      onChange={() => setRole("seeker")}
                      className="text-primary focus:ring-primary"
                    />
                    <span className="text-xs font-semibold text-on-surface">Job Seeker</span>
                  </label>
                  <label
                    className={
                      role === "employer"
                        ? "flex items-center gap-2 p-3 rounded border border-primary bg-surface-container-low cursor-pointer"
                        : "flex items-center gap-2 p-3 rounded border border-outline-variant cursor-pointer"
                    }
                  >
                    <input
                      type="radio"
                      name="role"
                      value="employer"
                      checked={role === "employer"}
                      onChange={() => setRole("employer")}
                      className="text-primary focus:ring-primary"
                    />
                    <span className="text-xs font-semibold text-on-surface">Employer</span>
                  </label>
                </div>
              </fieldset>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-on-surface">
                  Full Name or Company Name <span className="text-error">*</span>
                </span>
                <input
                  type="text"
                  required
                  placeholder="e.g., Wanjiku Kamau"
                  className="rounded border border-outline-variant px-3.5 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-on-surface">
                  Email Address <span className="text-error">*</span>
                </span>
                <input
                  type="email"
                  required
                  placeholder="name@domain.co.ke"
                  className="rounded border border-outline-variant px-3.5 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-on-surface">
                  Create Password <span className="text-error">*</span>
                </span>
                <input
                  type="password"
                  required
                  placeholder="Minimum 8 characters"
                  className="rounded border border-outline-variant px-3.5 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

              <button
                type="submit"
                className="w-full py-2.5 rounded bg-primary text-on-primary hover:bg-secondary text-sm font-semibold mt-2"
              >
                Create Account
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
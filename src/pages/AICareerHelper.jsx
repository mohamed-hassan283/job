import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AICareerHelper() {
  const [activeTab, setActiveTab] = useState("cv");
  const [aiState, setAiState] = useState("ready");

  const simulateGenerate = () => {
    setAiState("loading");
    setTimeout(() => setAiState("ready"), 700);
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <Navbar variant="profile" />

      <main className="flex-1 bg-surface-container-low py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-outline-variant text-primary text-xs font-semibold mb-2">
                <span className="material-symbols-outlined text-sm" aria-hidden="true">
                  auto_awesome
                </span>
                JobConnect AI Assistant
              </span>
              <h1 className="font-headline text-3xl font-bold text-on-surface">
                AI Career Helper
              </h1>
              <p className="text-sm text-on-surface-variant mt-1">
                Get tailored CV feedback, draft Kenyan-market cover letters, and match your skills to open roles.
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 bg-surface border border-outline-variant rounded p-1 self-start">
              {[
                { key: "ready", label: "Ready" },
                { key: "loading", label: "Loading" },
                { key: "error", label: "Error / Fallback" },
              ].map((st) => (
                <button
                  key={st.key}
                  type="button"
                  onClick={() => setAiState(st.key)}
                  className={
                    aiState === st.key
                      ? "px-3 py-1.5 rounded bg-primary text-on-primary text-xs font-semibold"
                      : "px-3 py-1.5 rounded text-on-surface-variant hover:text-primary text-xs font-semibold"
                  }
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 border-b border-outline-variant pb-3" role="tablist">
            {[
              { key: "cv", label: "CV Improvement" },
              { key: "cover", label: "Cover Letter Drafting" },
              { key: "match", label: "Skills-Based Matches" },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={activeTab === t.key}
                onClick={() => setActiveTab(t.key)}
                className={
                  activeTab === t.key
                    ? "px-4 py-2 rounded bg-primary text-on-primary text-sm font-semibold"
                    : "px-4 py-2 rounded bg-surface border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary text-sm font-semibold"
                }
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-5 bg-surface border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col gap-5">
              {activeTab === "cv" && (
                <div className="flex flex-col gap-4">
                  <h2 className="font-headline text-lg font-semibold text-on-surface">
                    Review Your CV
                  </h2>
                  <p className="text-xs text-on-surface-variant">
                    Paste your CV summary or upload a PDF to receive actionable improvements for Kenyan graduate recruiters.
                  </p>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-on-surface">Target Role</span>
                    <input
                      type="text"
                      defaultValue="Software Engineering Intern"
                      className="rounded border border-outline-variant px-3.5 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-on-surface">
                      CV Experience &amp; Projects
                    </span>
                    <textarea
                      rows={6}
                      defaultValue="Final-year BSc Computer Science student at University of Nairobi. Built a campus timetable web app using React and Node.js. Completed 8-week attachment at a local ICT firm."
                      className="rounded border border-outline-variant px-3.5 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={simulateGenerate}
                    className="w-full py-2.5 rounded bg-primary text-on-primary hover:bg-secondary text-sm font-semibold"
                  >
                    Analyze CV
                  </button>
                </div>
              )}

              {activeTab === "cover" && (
                <div className="flex flex-col gap-4">
                  <h2 className="font-headline text-lg font-semibold text-on-surface">
                    Draft a Cover Letter
                  </h2>
                  <p className="text-xs text-on-surface-variant">
                    Generate a tailored cover letter aligned to a specific Kenyan employer and role.
                  </p>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-on-surface">Company Name</span>
                    <input
                      type="text"
                      defaultValue="Safaricom PLC"
                      className="rounded border border-outline-variant px-3.5 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-on-surface">Key Strengths</span>
                    <textarea
                      rows={4}
                      defaultValue="React, TypeScript, REST APIs, collaborative agile teamwork, and strong academic record."
                      className="rounded border border-outline-variant px-3.5 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={simulateGenerate}
                    className="w-full py-2.5 rounded bg-primary text-on-primary hover:bg-secondary text-sm font-semibold"
                  >
                    Generate Draft
                  </button>
                </div>
              )}

              {activeTab === "match" && (
                <div className="flex flex-col gap-4">
                  <h2 className="font-headline text-lg font-semibold text-on-surface">
                    Your Top Skills
                  </h2>
                  <p className="text-xs text-on-surface-variant">
                    We match your profile skills against live Kenyan internships and entry-level roles.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["React & TypeScript", "Python", "SQL & Data Analysis", "Git"].map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant text-primary text-xs font-semibold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={simulateGenerate}
                    className="w-full py-2.5 rounded bg-primary text-on-primary hover:bg-secondary text-sm font-semibold"
                  >
                    Refresh Matches
                  </button>
                </div>
              )}
            </section>

            <section className="lg:col-span-7 bg-surface border border-outline-variant rounded-xl p-6 sm:p-8 shadow-sm min-h-80 flex flex-col justify-between gap-6">
              {aiState === "ready" && (
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between border-b border-outline-variant pb-4">
                    <h2 className="font-headline text-lg font-semibold text-on-surface">
                      CV Improvement Suggestions
                    </h2>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-success-container text-on-success-container text-xs font-semibold">
                      Score: 82 / 100
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded bg-surface-container-low border border-outline-variant p-4">
                      <h3 className="font-headline text-base font-semibold text-primary mb-1">
                        1. Quantify your project outcomes
                      </h3>
                      <p className="text-sm text-on-surface-variant">
                        Instead of &ldquo;Built a campus timetable web app,&rdquo; write: &ldquo;Built a React &amp; Node.js timetable app used by 320+ University of Nairobi students, reducing schedule lookup time by 40%.&rdquo;
                      </p>
                    </div>

                    <div className="rounded bg-surface-container-low border border-outline-variant p-4">
                      <h3 className="font-headline text-base font-semibold text-primary mb-1">
                        2. Highlight your industrial attachment
                      </h3>
                      <p className="text-sm text-on-surface-variant">
                        List 2–3 specific technologies and deliverables from your 8-week ICT attachment so Kenyan technical recruiters can verify hands-on readiness.
                      </p>
                    </div>

                    <div className="rounded bg-surface border border-outline-variant p-4">
                      <h3 className="font-headline text-base font-semibold text-on-surface mb-1">
                        Recommended Next Role
                      </h3>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-2">
                        <div>
                          <p className="text-sm font-semibold text-on-surface">
                            Software Engineering Intern — Safaricom PLC
                          </p>
                          <p className="text-xs text-on-surface-variant">
                            94% skill match · Nairobi
                          </p>
                        </div>
                        <Link
                          to="/jobs/1"
                          className="px-4 py-2 rounded border border-primary text-primary hover:bg-surface-container-low text-xs font-semibold self-start"
                        >
                          View Role
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {aiState === "loading" && (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-12 gap-4">
                  <div className="w-10 h-10 rounded-full border-4 border-surface-container border-t-primary animate-spin" />
                  <div>
                    <p className="font-headline text-base font-semibold text-on-surface">
                      Analyzing your profile...
                    </p>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Preparing tailored recommendations for Kenyan employers.
                    </p>
                  </div>
                </div>
              )}

              {aiState === "error" && (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-10 gap-4">
                  <span className="w-12 h-12 rounded-full bg-error-container text-on-error-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-xl" aria-hidden="true">
                      cloud_off
                    </span>
                  </span>
                  <div>
                    <h3 className="font-headline text-lg font-semibold text-on-surface">
                      AI assistant is temporarily unavailable
                    </h3>
                    <p className="text-sm text-on-surface-variant max-w-md mt-1">
                      You can retry in a moment or use our standard Kenyan CV &amp; cover letter checklist below.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setAiState("ready")}
                      className="px-5 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-sm font-semibold"
                    >
                      Retry Assistant
                    </button>
                    <Link
                      to="/jobs"
                      className="px-5 py-2 rounded border border-primary text-primary hover:bg-surface-container-low text-sm font-semibold"
                    >
                      Browse Jobs Instead
                    </Link>
                  </div>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
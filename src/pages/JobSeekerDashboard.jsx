import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function JobDetails() {
  const [saved, setSaved] = useState(false);
  const [fullName, setFullName] = useState("Wanjiku Kamau");
  const [email, setEmail] = useState("wanjiku.kamau@students.uonbi.ac.ke");
  const [note, setNote] = useState("");
  const [cvFile, setCvFile] = useState(null);
  const [cvError, setCvError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!cvFile) {
      setCvError(true);
      setSubmitted(false);
      return;
    }
    setCvError(false);
    setSubmitted(true);
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <Navbar variant="default" />

      <main className="flex-1 bg-surface-container-low py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Link
              to="/jobs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-secondary"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_back
              </span>
              <span>Back to Job Listings</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <article className="bg-surface border border-outline-variant rounded-xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
                <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-outline-variant">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0">
                      <span className="font-headline text-xl font-semibold text-primary">SF</span>
                    </div>
                    <div>
                      <h1 className="font-headline text-2xl font-bold text-on-surface">
                        Software Engineering Intern
                      </h1>
                      <p className="text-base text-on-surface-variant mt-0.5">Safaricom PLC</p>
                      <div className="flex flex-wrap items-center gap-2 mt-3">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface-container-low text-primary text-xs font-semibold">
                          <span className="material-symbols-outlined text-sm" aria-hidden="true">
                            location_on
                          </span>
                          Nairobi, Kenya
                        </span>
                        <span className="inline-flex items-center px-2.5 py-1 rounded bg-surface-container text-primary text-xs font-semibold">
                          Internship
                        </span>
                        <span className="inline-flex items-center px-2.5 py-1 rounded border border-outline-variant text-on-surface-variant text-xs font-semibold">
                          Technology &amp; IT
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSaved((prev) => !prev)}
                    aria-label="Save job"
                    aria-pressed={saved}
                    className={
                      saved
                        ? "inline-flex items-center justify-center gap-2 px-4 py-2 rounded border border-primary bg-surface-container-low text-primary shrink-0 self-start"
                        : "inline-flex items-center justify-center gap-2 px-4 py-2 rounded border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary shrink-0 self-start"
                    }
                  >
                    <span
                      className="material-symbols-outlined text-base"
                      style={saved ? { fontVariationSettings: "'FILL' 1" } : undefined}
                      aria-hidden="true"
                    >
                      {saved ? "bookmark" : "bookmark_border"}
                    </span>
                    <span className="text-xs font-semibold">{saved ? "Saved" : "Save Job"}</span>
                  </button>
                </header>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-surface-container-low border border-outline-variant rounded p-4">
                  <div>
                    <p className="text-xs text-on-surface-variant">Duration</p>
                    <p className="text-sm font-semibold text-on-surface mt-0.5">6 Months</p>
                  </div>
                  <div>
                    <p className="text-xs text-on-surface-variant">Stipend</p>
                    <p className="text-sm font-semibold text-on-surface mt-0.5 tabular-nums">
                      KES 35,000 / mo
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-on-surface-variant">Work Mode</p>
                    <p className="text-sm font-semibold text-on-surface mt-0.5">
                      Hybrid (Westlands)
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-on-surface-variant">Deadline</p>
                    <p className="text-sm font-semibold text-on-surface mt-0.5 tabular-nums">
                      24 Jan 2027
                    </p>
                  </div>
                </div>

                <section className="flex flex-col gap-3">
                  <h2 className="font-headline text-lg font-semibold text-on-surface">
                    Role Overview
                  </h2>
                  <p className="text-sm text-on-surface-variant max-w-prose">
                    Join Safaricom&apos;s Digital Engineering team in Nairobi to build resilient web and mobile services powering millions of Kenyans. You will pair with senior engineers on API integrations, automated testing, and user-facing React components.
                  </p>
                </section>

                <section className="flex flex-col gap-3">
                  <h2 className="font-headline text-lg font-semibold text-on-surface">
                    Key Responsibilities
                  </h2>
                  <ul className="list-disc pl-5 space-y-2 text-sm text-on-surface-variant">
                    <li>Develop and test clean frontend and backend modules in agile two-week sprints.</li>
                    <li>Collaborate with product designers and QA engineers to resolve UI and API defects.</li>
                    <li>Document technical endpoints and participate in weekly code reviews.</li>
                  </ul>
                </section>

                <section className="flex flex-col gap-3">
                  <h2 className="font-headline text-lg font-semibold text-on-surface">
                    Requirements
                  </h2>
                  <ul className="list-disc pl-5 space-y-2 text-sm text-on-surface-variant">
                    <li>
                      Final-year student or recent graduate (2025–2026) in Computer Science, Software Engineering, or IT from a recognized Kenyan university.
                    </li>
                    <li>
                      Working knowledge of JavaScript/TypeScript, React, or Python, plus Git version control.
                    </li>
                    <li>Strong communication skills and eagerness to learn in a fast-paced team.</li>
                  </ul>
                </section>
              </article>
            </div>

            <aside className="lg:col-span-5 bg-surface border border-outline-variant rounded-xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
              <div className="border-b border-outline-variant pb-4">
                <h2 className="font-headline text-xl font-semibold text-on-surface">
                  Apply for this Role
                </h2>
                <p className="text-xs text-on-surface-variant mt-1">
                  Upload your CV and cover letter to submit your application directly to Safaricom PLC.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-on-surface">
                    Full Name <span className="text-error">*</span>
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-on-surface">
                    Email Address <span className="text-error">*</span>
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-on-surface">
                    Upload CV (PDF or DOCX) <span className="text-error">*</span>
                  </span>
                  <div className="border border-dashed border-outline-variant rounded bg-surface-container-low p-4 text-center">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                      className="block w-full text-xs text-on-surface-variant file:mr-3 file:py-1.5 file:px-3 file:rounded file:border file:border-primary file:bg-surface file:text-primary file:font-semibold hover:file:bg-surface-container"
                    />
                  </div>
                  {cvError && (
                    <span role="alert" className="text-xs text-error">
                      Please attach your CV before submitting.
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-on-surface">
                    Upload Cover Letter (PDF or DOCX)
                  </span>
                  <div className="border border-dashed border-outline-variant rounded bg-surface-container-low p-4 text-center">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="block w-full text-xs text-on-surface-variant file:mr-3 file:py-1.5 file:px-3 file:rounded file:border file:border-primary file:bg-surface file:text-primary file:font-semibold hover:file:bg-surface-container"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-on-surface">
                    Short Note to Hiring Team
                  </span>
                  <textarea
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Highlight your university, availability date, or portfolio link..."
                    className="w-full rounded border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>

                {submitted && (
                  <div
                    role="status"
                    className="rounded bg-success-container text-on-success-container p-3.5 flex items-center gap-2.5"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      check_circle
                    </span>
                    <span className="text-xs">
                      Application submitted! Track its status in your Job Seeker Dashboard.
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-primary text-on-primary hover:bg-secondary transition-colors text-sm font-semibold"
                >
                  Submit Application
                </button>

                <Link
                  to="/ai-helper"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded bg-surface border border-primary text-primary hover:bg-surface-container-low transition-colors text-sm font-semibold"
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    auto_awesome
                  </span>
                  <span>Draft Cover Letter with AI</span>
                </Link>
              </form>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
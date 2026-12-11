import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CATEGORIES } from "../data/JobsData.jsx";

export default function Home() {
  const [q, setQ] = useState("");
  const [location, setLocation] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (location.trim()) params.set("location", location.trim());
    const queryString = params.toString();
    navigate(queryString ? `/jobs?${queryString}` : "/jobs");
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <Navbar variant="default" />

      <main className="flex-1">
        <section className="bg-surface-container-low border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-surface border border-outline-variant text-primary">
                  <span className="w-2 h-2 rounded-full bg-secondary" aria-hidden="true" />
                  <span className="text-xs font-semibold">
                    Kenya&apos;s Early-Career &amp; Graduate Network
                  </span>
                </div>

                <h1 className="font-headline text-3xl md:text-[44px] md:leading-[52px] font-bold text-on-surface">
                  Launch your career across Kenya with trusted employers
                </h1>

                <p className="text-base text-on-surface-variant max-w-prose">
                  Discover verified internships, industrial attachments, graduate trainee programs, and entry-level roles from leading Kenyan organizations.
                </p>

                <form
                  onSubmit={handleSearch}
                  className="bg-surface border border-outline-variant rounded-xl p-2 shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-2"
                >
                  <div className="sm:col-span-5 relative flex items-center">
                    <span className="material-symbols-outlined text-on-surface-variant absolute left-3 pointer-events-none" aria-hidden="true">
                      search
                    </span>
                    <input
                      type="search"
                      value={q}
                      onChange={(e) => setQ(e.target.value)}
                      aria-label="Search by job title or company"
                      placeholder="Job title or company (e.g., Safaricom)"
                      className="w-full rounded border-0 bg-surface pl-10 pr-3 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div className="sm:col-span-4 relative flex items-center sm:border-l border-outline-variant">
                    <span className="material-symbols-outlined text-on-surface-variant absolute left-3 pointer-events-none" aria-hidden="true">
                      location_on
                    </span>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      aria-label="Location"
                      placeholder="City (e.g., Nairobi, Mombasa)"
                      className="w-full rounded border-0 bg-surface pl-10 pr-3 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <button
                      type="submit"
                      className="w-full h-full inline-flex items-center justify-center px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-secondary transition-colors text-sm font-semibold"
                    >
                      Search Jobs
                    </button>
                  </div>
                </form>

                <div className="grid grid-cols-3 gap-4 pt-2 max-w-lg">
                  <div>
                    <p className="font-headline text-2xl font-bold text-primary tabular-nums">420+</p>
                    <p className="text-xs text-on-surface-variant">Active Roles</p>
                  </div>
                  <div>
                    <p className="font-headline text-2xl font-bold text-primary tabular-nums">150+</p>
                    <p className="text-xs text-on-surface-variant">Kenyan Employers</p>
                  </div>
                  <div>
                    <p className="font-headline text-2xl font-bold text-primary tabular-nums">18k+</p>
                    <p className="text-xs text-on-surface-variant">Students &amp; Grads</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-outline-variant bg-surface shadow-sm">
                  <img
                    src="https://lh3.googleusercontent.com/aida/ALJJyrC9jM5gy8NXXMKBk4sm6dvTXT69B6Yo59EFU0GkVjCPGpZRvZdFh1KrWLxVznmHOeXkZ95ySny3w953FdPyfXmYsuNhyxzOFi2-v0psVWgLXhAPlU94ym1cuMhFxBAjF738-E1PPPSGMbGsxNwQbnnA7TcFTyn29DmI4pFva_24GlS_ohQ6P9AkcEofMKw1--oejIk6LY_otp1Oz1Toyl7Mnp2raUsaVoyaRFdr15lySmgUy07igFxxK_T_JaCztg"
                    alt="Young Kenyan graduates collaborating on laptops in a Nairobi office"
                    className="w-full h-72 sm:h-80 lg:h-96 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 lg:py-16 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="font-headline text-2xl font-bold text-on-surface">
                  Explore Opportunities by Category
                </h2>
                <p className="text-sm text-on-surface-variant mt-1">
                  Find internships, attachments, and entry-level roles tailored to your degree.
                </p>
              </div>
              <Link
                to="/jobs"
                className="text-sm font-semibold text-primary hover:text-secondary inline-flex items-center gap-1"
              >
                <span>Browse all categories</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/jobs?category=${encodeURIComponent(cat.id)}`}
                  className="bg-surface border border-outline-variant rounded-xl p-5 hover:border-primary hover:bg-surface-container-low transition-colors flex items-center gap-4"
                >
                  <span className="w-11 h-11 rounded bg-surface-container-low text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-xl" aria-hidden="true">
                      {cat.icon}
                    </span>
                  </span>
                  <div>
                    <h3 className="font-headline text-base font-semibold text-on-surface">
                      {cat.label}
                    </h3>
                    <p className="text-xs text-on-surface-variant tabular-nums">
                      {cat.count} open roles
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 lg:py-16 bg-surface-container-low border-y border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="font-headline text-2xl font-bold text-on-surface">
                  Featured Opportunities
                </h2>
                <p className="text-sm text-on-surface-variant mt-1">
                  Latest verified openings closing soon across Kenya.
                </p>
              </div>
              <Link
                to="/jobs"
                className="inline-flex items-center justify-center px-4 py-2 rounded bg-surface border border-primary text-primary hover:bg-surface-container transition-colors text-sm font-semibold"
              >
                View All Jobs
              </Link>
            </div>

            <div className="bg-surface border border-outline-variant rounded-xl p-10 text-center flex flex-col items-center gap-3">
              <span className="w-12 h-12 rounded-full bg-surface-container-low text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-xl" aria-hidden="true">
                  work_outline
                </span>
              </span>
              <h3 className="font-headline text-lg font-semibold text-on-surface">
                No live featured vacancies yet
              </h3>
              <p className="text-sm text-on-surface-variant max-w-md">
                Connect your live employer feed to display verified Kenyan openings here, or browse the full directory.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
                <Link
                  to="/jobs"
                  className="px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-secondary text-sm font-semibold transition-colors"
                >
                  Browse Job Listings
                </Link>
                <Link
                  to="/employer#post-job"
                  className="px-5 py-2.5 rounded bg-surface border border-primary text-primary hover:bg-surface-container-low text-sm font-semibold transition-colors"
                >
                  Post a Vacancy
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 lg:py-16 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-surface-container-low border border-outline-variant rounded-xl p-8 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-surface border border-outline-variant text-primary text-xs font-semibold">
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      auto_awesome
                    </span>
                    AI Career Helper
                  </span>
                  <h2 className="font-headline text-2xl font-bold text-on-surface">
                    Stand out with tailored CVs &amp; cover letters
                  </h2>
                  <p className="text-sm text-on-surface-variant">
                    Get instant feedback on your CV, draft role-specific cover letters, and discover Kenyan opportunities matched to your academic skills.
                  </p>
                </div>
                <div>
                  <Link
                    to="/ai-helper"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-secondary transition-colors text-sm font-semibold"
                  >
                    <span>Open AI Career Helper</span>
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </div>

              <div className="bg-surface border border-outline-variant rounded-xl p-8 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-surface-container-low text-primary text-xs font-semibold">
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      business_center
                    </span>
                    For Kenyan Employers
                  </span>
                  <h2 className="font-headline text-2xl font-bold text-on-surface">
                    Hire vetted students and fresh graduates
                  </h2>
                  <p className="text-sm text-on-surface-variant">
                    Publish internships, attachments, and graduate trainee roles in minutes. Review CVs and update applicant statuses from one clean dashboard.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/employer#post-job"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-surface border border-primary text-primary hover:bg-surface-container-low transition-colors text-sm font-semibold"
                  >
                    Post a Vacancy
                  </Link>
                  <Link
                    to="/employer"
                    className="text-sm font-semibold text-on-surface-variant hover:text-primary px-3 py-2"
                  >
                    Go to Employer Dashboard
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer /> 
    </div>
  );
}
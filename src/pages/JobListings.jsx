import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CATEGORIES, EMPLOYMENT_TYPES, INITIAL_JOBS } from "../data/JobsData.jsx";

export default function JobListings() {
  const [searchParams] = useSearchParams();
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [query, setQuery] = useState(() => searchParams.get("q") || "");
  const [location, setLocation] = useState(() => searchParams.get("location") || "");
  const [selectedCategories, setSelectedCategories] = useState(() => {
    const initialCat = searchParams.get("category");
    return initialCat ? [initialCat] : [];
  });
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [viewState, setViewState] = useState("results");

  useEffect(() => {
    const qParam = searchParams.get("q");
    const locParam = searchParams.get("location");
    const catParam = searchParams.get("category");
    if (qParam !== null) setQuery(qParam);
    if (locParam !== null) setLocation(locParam);
    if (catParam) setSelectedCategories([catParam]);
  }, [searchParams]);

  const toggleCategory = (cat) => {
    setViewState("results");
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  const toggleType = (type) => {
    setViewState("results");
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type]
    );
  };

  const toggleSaveJob = (id) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === id ? { ...job, saved: !job.saved } : job))
    );
  };

  const resetFilters = () => {
    setQuery("");
    setLocation("");
    setSelectedCategories([]);
    setSelectedTypes([]);
    setViewState("results");
  };

  const filteredJobs = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    const locLower = location.trim().toLowerCase();

    return jobs.filter((job) => {
      const matchQ =
        !qLower ||
        job.title.toLowerCase().includes(qLower) ||
        job.company.toLowerCase().includes(qLower);
      const matchLoc = !locLower || job.location.toLowerCase().includes(locLower);
      const matchCat =
        selectedCategories.length === 0 || selectedCategories.includes(job.category);
      const matchType =
        selectedTypes.length === 0 || selectedTypes.includes(job.type);

      return matchQ && matchLoc && matchCat && matchType;
    });
  }, [jobs, query, location, selectedCategories, selectedTypes]);

  const activeDisplayState =
    viewState === "results" && filteredJobs.length === 0 ? "empty" : viewState;

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <Navbar variant="default" />

      <main className="flex-1 bg-surface-container-low py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <section className="mb-8 flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="font-headline text-3xl font-bold text-on-surface">
                  Find Opportunities in Kenya
                </h1>
                <p className="text-sm text-on-surface-variant mt-1">
                  Search by job title, company, or location and filter by category or employment type.
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 bg-surface border border-outline-variant rounded p-1 self-start">
                {["results", "loading", "empty", "error"].map((stateKey) => (
                  <button
                    key={stateKey}
                    type="button"
                    onClick={() => setViewState(stateKey)}
                    className={
                      viewState === stateKey
                        ? "px-3 py-1.5 rounded bg-primary text-on-primary text-xs font-semibold capitalize"
                        : "px-3 py-1.5 rounded text-on-surface-variant hover:text-primary text-xs font-semibold capitalize"
                    }
                  >
                    {stateKey}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-surface border border-outline-variant rounded-xl p-4 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-5 relative flex items-center">
                <span className="material-symbols-outlined text-on-surface-variant absolute left-3.5 pointer-events-none" aria-hidden="true">
                  search
                </span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setViewState("results");
                    setQuery(e.target.value);
                  }}
                  placeholder="Search title or company (e.g., Safaricom, Analyst)"
                  className="w-full rounded border border-outline-variant bg-surface pl-10 pr-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="md:col-span-4 relative flex items-center">
                <span className="material-symbols-outlined text-on-surface-variant absolute left-3.5 pointer-events-none" aria-hidden="true">
                  location_on
                </span>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => {
                    setViewState("results");
                    setLocation(e.target.value);
                  }}
                  placeholder="Location (Nairobi, Mombasa, Kisumu)"
                  className="w-full rounded border border-outline-variant bg-surface pl-10 pr-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="md:col-span-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setViewState("results")}
                  className="flex-1 inline-flex items-center justify-center px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-secondary transition-colors text-sm font-semibold"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center justify-center px-3.5 py-2.5 rounded bg-surface border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary transition-colors text-xs font-semibold"
                >
                  Reset
                </button>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <aside className="lg:col-span-3 bg-surface border border-outline-variant rounded-xl p-5 flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-lg font-semibold text-on-surface">Filters</h2>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Clear all
                </button>
              </div>

              <fieldset className="flex flex-col gap-2.5">
                <legend className="text-sm font-semibold text-on-surface mb-1">Category</legend>
                {CATEGORIES.slice(0, 5).map((cat) => (
                  <label key={cat.id} className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat.id)}
                      onChange={() => toggleCategory(cat.id)}
                      className="rounded border-outline-variant text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-on-surface">{cat.label}</span>
                  </label>
                ))}
              </fieldset>

              <hr className="border-outline-variant" />

              <fieldset className="flex flex-col gap-2.5">
                <legend className="text-sm font-semibold text-on-surface mb-1">
                  Employment Type
                </legend>
                {EMPLOYMENT_TYPES.map((type) => (
                  <label key={type} className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(type)}
                      onChange={() => toggleType(type)}
                      className="rounded border-outline-variant text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-on-surface">{type}</span>
                  </label>
                ))}
              </fieldset>
            </aside>

            <section className="lg:col-span-9 flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-on-surface-variant tabular-nums">
                  Showing {filteredJobs.length} verified{" "}
                  {filteredJobs.length === 1 ? "opportunity" : "opportunities"}
                </p>
              </div>

              {activeDisplayState === "results" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
                  {filteredJobs.map((job) => (
                    <article
                      key={job.id}
                      className="h-full bg-surface border border-outline-variant rounded-xl p-6 shadow-sm hover:border-secondary transition-colors flex flex-col justify-between gap-5"
                    >
                      <header className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3.5">
                          <div className="w-12 h-12 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0">
                            <span className="font-headline text-lg font-semibold text-primary">
                              {job.initials}
                            </span>
                          </div>
                          <div>
                            <h3 className="font-headline text-lg font-semibold text-on-surface">
                              {job.title}
                            </h3>
                            <p className="text-sm text-on-surface-variant">{job.company}</p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleSaveJob(job.id)}
                          aria-label="Save job"
                          aria-pressed={job.saved}
                          className={
                            job.saved
                              ? "inline-flex items-center justify-center w-9 h-9 rounded border border-primary bg-surface-container-low text-primary shrink-0"
                              : "inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary shrink-0"
                          }
                        >
                          <span
                            className="material-symbols-outlined text-lg"
                            style={job.saved ? { fontVariationSettings: "'FILL' 1" } : undefined}
                            aria-hidden="true"
                          >
                            {job.saved ? "bookmark" : "bookmark_border"}
                          </span>
                        </button>
                      </header>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface-container-low text-primary text-xs font-semibold">
                          <span className="material-symbols-outlined text-sm" aria-hidden="true">
                            location_on
                          </span>
                          {job.location}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-1 rounded bg-surface-container text-primary text-xs font-semibold">
                          {job.type}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-1 rounded border border-outline-variant text-on-surface-variant text-xs font-semibold">
                          {job.category}
                        </span>
                      </div>

                      <footer className="flex items-center justify-between gap-4 pt-4 border-t border-outline-variant">
                        <span className="text-xs text-on-surface-variant tabular-nums">
                          Deadline: {job.deadline}
                        </span>
                        <Link
                          to={`/jobs/${job.id}`}
                          className="inline-flex items-center justify-center px-4 py-2 rounded bg-surface border border-primary text-primary hover:bg-surface-container-low text-sm font-semibold"
                        >
                          View Details
                        </Link>
                      </footer>
                    </article>
                  ))}
                </div>
              )}

              {activeDisplayState === "loading" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {[0, 1].map((idx) => (
                    <div
                      key={idx}
                      className="bg-surface border border-outline-variant rounded-xl p-6 flex flex-col gap-4 animate-pulse"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded bg-surface-container" />
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-surface-container rounded w-2/3" />
                          <div className="h-3 bg-surface-container rounded w-1/3" />
                        </div>
                      </div>
                      <div className="h-6 bg-surface-container rounded w-1/2" />
                      <div className="h-9 bg-surface-container rounded w-full" />
                    </div>
                  ))}
                </div>
              )}

              {activeDisplayState === "empty" && (
                <div className="bg-surface border border-outline-variant rounded-xl p-10 text-center flex flex-col items-center gap-3">
                  <span className="w-12 h-12 rounded-full bg-surface-container-low text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-xl" aria-hidden="true">
                      search_off
                    </span>
                  </span>
                  <h3 className="font-headline text-lg font-semibold text-on-surface">
                    No matching jobs found
                  </h3>
                  <p className="text-sm text-on-surface-variant max-w-md">
                    Try adjusting your search keywords, location, or clearing some active filters.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-2 px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-secondary text-sm font-semibold"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}

              {activeDisplayState === "error" && (
                <div className="bg-surface border border-error rounded-xl p-8 text-center flex flex-col items-center gap-3">
                  <span className="w-12 h-12 rounded-full bg-error-container text-on-error-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-xl" aria-hidden="true">
                      error_outline
                    </span>
                  </span>
                  <h3 className="font-headline text-lg font-semibold text-on-surface">
                    Unable to load job listings
                  </h3>
                  <p className="text-sm text-on-surface-variant max-w-md">
                    We encountered a temporary connection issue. Please try refreshing the listings.
                  </p>
                  <button
                    type="button"
                    onClick={() => setViewState("results")}
                    className="mt-2 px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-secondary text-sm font-semibold"
                  >
                    Retry
                  </button>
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
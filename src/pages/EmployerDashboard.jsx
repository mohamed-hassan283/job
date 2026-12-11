import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const INITIAL_VACANCIES = [
  {
    id: 1,
    title: "Software Engineering Intern",
    type: "Internship",
    applicants: 64,
    deadline: "24 Jan 2027",
    status: "Active",
  },
  {
    id: 2,
    title: "M-PESA Product Analyst Trainee",
    type: "Graduate Trainee",
    applicants: 82,
    deadline: "02 Feb 2027",
    status: "Active",
  },
  {
    id: 3,
    title: "Network Operations Attachment",
    type: "Industrial Attachment",
    applicants: 40,
    deadline: "10 Nov 2026",
    status: "Closed",
  },
];

const INITIAL_CANDIDATES = [
  {
    id: 1,
    name: "Wanjiku Kamau",
    role: "Software Engineering Intern",
    university: "University of Nairobi",
    status: "Shortlisted",
  },
  {
    id: 2,
    name: "Brian Otieno",
    role: "M-PESA Product Analyst Trainee",
    university: "Strathmore University",
    status: "Under Review",
  },
];

export default function EmployerDashboard() {
  const [vacancies, setVacancies] = useState(INITIAL_VACANCIES);
  const [candidates, setCandidates] = useState(INITIAL_CANDIDATES);
  const [modalOpen, setModalOpen] = useState(false);

  const closeVacancy = (id) => {
    setVacancies((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: "Closed" } : item))
    );
  };

  const updateCandidateStatus = (id, newStatus) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
    );
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <Navbar variant="employer" onOpenPostModal={() => {openNewVacancy}}/>

      <main className="flex-1 bg-surface-container-low py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <section className="bg-surface border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0">
                <span className="font-headline text-2xl font-bold text-primary">SF</span>
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <h1 className="font-headline text-2xl font-bold text-on-surface">
                    Safaricom PLC
                  </h1>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container text-xs font-semibold">
                    Verified Employer
                  </span>
                </div>
                <p className="text-sm text-on-surface-variant mt-0.5">
                  Telecommunications &amp; FinTech · Westlands, Nairobi · Early Careers Team
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-secondary text-sm font-semibold"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  add
                </span>
                <span>Post New Vacancy</span>
              </button>
            </div>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <article className="bg-surface border border-outline-variant rounded-xl p-5 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-on-surface-variant">Total Posted Jobs</span>
                <span className="w-9 h-9 rounded bg-surface-container-low text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    work_history
                  </span>
                </span>
              </div>
              <p className="font-headline text-3xl font-bold text-on-surface tabular-nums">14</p>
            </article>

            <article className="bg-surface border border-outline-variant rounded-xl p-5 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-on-surface-variant">Active Vacancies</span>
                <span className="w-9 h-9 rounded bg-success-container text-on-success-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    check_circle
                  </span>
                </span>
              </div>
              <p className="font-headline text-3xl font-bold text-on-surface tabular-nums">4</p>
            </article>

            <article className="bg-surface border border-outline-variant rounded-xl p-5 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-on-surface-variant">Total Applicants</span>
                <span className="w-9 h-9 rounded bg-surface-container-low text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    group
                  </span>
                </span>
              </div>
              <p className="font-headline text-3xl font-bold text-on-surface tabular-nums">186</p>
            </article>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="font-headline text-xl font-semibold text-on-surface">
              Manage Job Listings
            </h2>

            <div className="w-full overflow-x-auto bg-surface border border-outline-variant rounded-xl shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface-container-low border-b border-outline-variant">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-on-surface">
                      Vacancy Title
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-on-surface">
                      Type
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-on-surface">
                      Applicants
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-on-surface">
                      Deadline
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-on-surface">
                      Status
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-on-surface text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {vacancies.map((v) => (
                    <tr key={v.id} className="hover:bg-surface-container-low">
                      <td className="px-5 py-4 text-sm font-semibold text-on-surface">{v.title}</td>
                      <td className="px-5 py-4 text-sm text-on-surface-variant">{v.type}</td>
                      <td className="px-5 py-4 text-sm text-on-surface tabular-nums">
                        {v.applicants}
                      </td>
                      <td className="px-5 py-4 text-sm text-on-surface-variant tabular-nums">
                        {v.deadline}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={
                            v.status === "Active"
                              ? "inline-flex items-center px-2.5 py-1 rounded-full bg-success-container text-on-success-container text-xs font-semibold"
                              : "inline-flex items-center px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant text-xs font-semibold"
                          }
                        >
                          {v.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => setModalOpen(true)}
                          className="px-3 py-1.5 rounded border border-primary text-primary hover:bg-surface-container-low text-xs font-semibold"
                        >
                          Edit
                        </button>
                        {v.status === "Active" && (
                          <button
                            type="button"
                            onClick={() => closeVacancy(v.id)}
                            className="px-3 py-1.5 rounded border border-outline-variant text-on-surface-variant hover:border-error hover:text-error text-xs font-semibold"
                          >
                            Close
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="font-headline text-xl font-semibold text-on-surface">
              Review Recent Applications
            </h2>

            <div className="w-full overflow-x-auto bg-surface border border-outline-variant rounded-xl shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface-container-low border-b border-outline-variant">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-on-surface">
                      Candidate
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-on-surface">
                      Applied Role
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-on-surface">
                      University
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-on-surface">
                      Status
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-on-surface text-right">
                      Decision
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {candidates.map((cand) => (
                    <tr key={cand.id} className="hover:bg-surface-container-low">
                      <td className="px-5 py-4 text-sm font-semibold text-on-surface">
                        {cand.name}
                      </td>
                      <td className="px-5 py-4 text-sm text-on-surface-variant">{cand.role}</td>
                      <td className="px-5 py-4 text-sm text-on-surface-variant">
                        {cand.university}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={
                            cand.status === "Shortlisted" || cand.status === "Accepted"
                              ? "inline-flex items-center px-2.5 py-1 rounded-full bg-success-container text-on-success-container text-xs font-semibold"
                              : cand.status === "Rejected"
                              ? "inline-flex items-center px-2.5 py-1 rounded-full bg-error-container text-on-error-container text-xs font-semibold"
                              : "inline-flex items-center px-2.5 py-1 rounded-full bg-info-container text-on-info-container text-xs font-semibold"
                          }
                        >
                          {cand.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <select
                          aria-label={`Update status for ${cand.name}`}
                          value={cand.status}
                          onChange={(e) => updateCandidateStatus(cand.id, e.target.value)}
                          className="rounded border border-outline-variant bg-surface px-2.5 py-1.5 text-xs text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
                        >
                          <option value="Under Review">Under Review</option>
                          <option value="Shortlisted">Shortlisted</option>
                          <option value="Accepted">Accepted</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="bg-surface border border-outline-variant rounded-xl max-w-lg w-full p-6 shadow-sm flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h2 id="modal-title" className="font-headline text-xl font-semibold text-on-surface">
                Post a New Vacancy
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded border border-outline-variant text-on-surface-variant hover:text-primary flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setModalOpen(false);
              }}
              className="flex flex-col gap-4"
            >
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-on-surface">
                  Job Title <span className="text-error">*</span>
                </span>
                <input
                  type="text"
                  required
                  placeholder="e.g., Cloud Engineering Intern"
                  className="rounded border border-outline-variant px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-on-surface">Category</span>
                  <select className="rounded border border-outline-variant px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary">
                    <option>Technology &amp; IT</option>
                    <option>Finance &amp; Banking</option>
                    <option>Engineering</option>
                    <option>Operations</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-on-surface">Employment Type</span>
                  <select className="rounded border border-outline-variant px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary">
                    <option>Internship</option>
                    <option>Industrial Attachment</option>
                    <option>Graduate Trainee</option>
                    <option>Entry-Level</option>
                  </select>
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-on-surface">Location</span>
                  <input
                    type="text"
                    placeholder="Nairobi, Kenya"
                    className="rounded border border-outline-variant px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-on-surface">Deadline</span>
                  <input
                    type="date"
                    className="rounded border border-outline-variant px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>
              </div>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded border border-primary text-primary hover:bg-surface-container-low text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-sm font-semibold"
                >
                  Publish Vacancy
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
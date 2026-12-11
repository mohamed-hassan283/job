import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ProfileSettings() {
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedBanner(true);
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <Navbar variant="profile" />

      <main className="flex-1 bg-surface-container-low py-8 lg:py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div>
            <h1 className="font-headline text-3xl font-bold text-on-surface">
              Profile &amp; Settings
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Keep your academic credentials, default CV, and notification preferences up to date.
            </p>
          </div>

          <section className="bg-surface border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src="C:\Users\hp\Downloads\WhatsApp Image 2026-12-10 at 08.41.45.jpeg"
                alt="Mohamed Hassan"
                className="w-16 h-16 rounded-full object-cover border border-outline-variant"
              />
              <div>
                <h2 className="font-headline text-lg font-semibold text-on-surface">
                  Mohamed Hassan 
                </h2>
                <p className="text-sm text-on-surface-variant">
                 mhfk2510@gmail.com 
                </p>
              </div>
            </div>
            <button
              type="button"
              className="px-4 py-2 rounded border border-primary text-primary hover:bg-surface-container-low text-sm font-semibold"
            >
              Change Photo
            </button>
          </section>

          <form
            onSubmit={handleSave}
            className="bg-surface border border-outline-variant rounded-xl p-6 sm:p-8 shadow-sm flex flex-col gap-6"
          >
            <h2 className="font-headline text-xl font-semibold text-on-surface border-b border-outline-variant pb-3">
              Personal &amp; Academic Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-on-surface">
                  Full Name <span className="text-error">*</span>
                </span>
                <input
                  type="text"
                  defaultValue="Wanjiku Kamau"
                  required
                  className="rounded border border-outline-variant px-3.5 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-on-surface">Phone Number (Kenya)</span>
                <input
                  type="tel"
                  defaultValue="+254 712 345 678"
                  className="rounded border border-outline-variant px-3.5 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-on-surface">
                  University / Institution
                </span>
                <input
                  type="text"
                  defaultValue="University of Nairobi"
                  className="rounded border border-outline-variant px-3.5 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-on-surface">Degree / Course</span>
                <input
                  type="text"
                  defaultValue="BSc Computer Science"
                  className="rounded border border-outline-variant px-3.5 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-on-surface">Preferred Location</span>
                <select
                  defaultValue="Nairobi"
                  className="rounded border border-outline-variant px-3.5 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  <option value="Nairobi">Nairobi</option>
                  <option value="Mombasa">Mombasa</option>
                  <option value="Kisumu">Kisumu</option>
                  <option value="Nakuru">Nakuru</option>
                  <option value="Remote / Hybrid">Remote / Hybrid</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-on-surface">Default CV on File</span>
                <div className="flex items-center justify-between rounded border border-outline-variant bg-surface-container-low px-3.5 py-2">
                  <span className="text-xs text-on-surface truncate">
                    Mohamed_Hassan_CV_2026.pdf
                  </span>
                  <span className="text-xs font-semibold text-primary shrink-0 ml-2">
                    Replace
                  </span>
                </div>
              </label>
            </div>

            <hr className="border-outline-variant" />

            <h2 className="font-headline text-xl font-semibold text-on-surface">
              Notification Preferences
            </h2>
            <div className="flex flex-col gap-3">
              <label className="flex items-center justify-between gap-4 cursor-pointer">
                <div>
                  <p className="text-sm font-semibold text-on-surface">
                    Application status updates
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    Receive email alerts when an employer shortlists or reviews your application.
                  </p>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded border-outline-variant text-primary focus:ring-primary w-5 h-5"
                />
              </label>

              <label className="flex items-center justify-between gap-4 cursor-pointer">
                <div>
                  <p className="text-sm font-semibold text-on-surface">
                    Weekly graduate job digest
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    Get curated Kenyan internships and trainee openings matching your skills.
                  </p>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded border-outline-variant text-primary focus:ring-primary w-5 h-5"
                />
              </label>
            </div>

            {savedBanner && (
              <div
                role="status"
                className="rounded bg-success-container text-on-success-container p-3.5 flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  check_circle
                </span>
                <span className="text-xs">Your profile and settings have been saved.</span>
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-outline-variant">
              <button
                type="button"
                className="px-4 py-2 rounded text-error hover:bg-error-container text-sm font-semibold"
              >
                Delete Account
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded bg-primary text-on-primary hover:bg-secondary text-sm font-semibold"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
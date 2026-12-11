import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-outline-variant py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              work
            </span>
          </span>
          <div>
            <p className="font-headline text-base font-semibold text-on-surface">
              JobConnect Kenya
            </p>
            <p className="text-xs text-on-surface-variant">
              Connecting Kenyan students &amp; graduates with verified employers.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <Link to="/jobs" className="text-xs text-on-surface-variant hover:text-primary">
            Find Jobs
          </Link>
          <Link to="/ai-helper" className="text-xs text-on-surface-variant hover:text-primary">
            AI Career Helper
          </Link>
          <Link to="/employer" className="text-xs text-on-surface-variant hover:text-primary">
            For Employers
          </Link>
          <Link to="/profile" className="text-xs text-on-surface-variant hover:text-primary">
            Profile &amp; Settings
          </Link>
        </div>
      </div>
    </footer>
  );
}
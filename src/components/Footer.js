import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-100 bg-slate-50 py-8 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand signature */}
        <div className="flex flex-col items-center md:items-start">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            AuraBlog
          </p>
          <p className="text-xs text-slate-500 mt-1">
            A Next.js SSR demonstration blog app.
          </p>
        </div>

        {/* Mid slogan */}
        <div className="text-center">
          <p className="text-xs font-medium text-slate-400">
            Powered by Oronium ⚙️
          </p>
        </div>

        {/* Copyright */}
        <div className="text-center md:text-right">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} AuraBlog. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

'use client';

import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full max-w-lg">
      {/* Search icon */}
      <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />

      {/* Input */}
      <input
        type="text"
        placeholder="Search articles by title, keywords or content..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-12 pl-12 pr-10 rounded-2xl border border-gray-200 bg-white text-sm text-slate-900 placeholder-slate-400 outline-none transition-all focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
      />

      {/* Clear button */}
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 flex items-center justify-center h-6 w-6 rounded-full bg-slate-100 text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-all dark:bg-slate-800 dark:hover:bg-slate-700"
          title="Clear search"
        >
          <X size={12} />
        </button>
      )}
    </div>
  );
}

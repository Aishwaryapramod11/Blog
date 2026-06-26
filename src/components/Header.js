'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';

const CATEGORIES = ['All', 'Tech', 'Design', 'Productivity', 'Career'];

export default function Header({ activeCategory, onSelectCategory }) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-md shadow-indigo-200 dark:shadow-none">
            <Sparkles size={20} />
          </div>
          <span className="font-sans text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Aura<span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">Blog</span>
          </span>
        </div>

        {/* Navigation Categories */}
        <nav className="hidden md:flex items-center gap-1">
          {CATEGORIES.map(category => {
            const isActive = activeCategory === (category === 'All' ? '' : category);
            return (
              <button
                key={category}
                onClick={() => onSelectCategory(category === 'All' ? '' : category)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold tracking-wide transition-all ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Aishwaryapramod11/Blog"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-slate-800 transition-all dark:bg-slate-800 dark:hover:bg-slate-700"
          >
            GitHub
          </a>
        </div>
      </div>

      {/* Mobile Categories scroll bar */}
      <div className="flex md:hidden border-t border-gray-50 bg-white/90 overflow-x-auto py-2 px-4 gap-2 scrollbar-none dark:border-slate-800/50 dark:bg-slate-900/90">
        {CATEGORIES.map(category => {
          const isActive = activeCategory === (category === 'All' ? '' : category);
          return (
            <button
              key={category}
              onClick={() => onSelectCategory(category === 'All' ? '' : category)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all ${
                isActive
                  ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </header>
  );
}

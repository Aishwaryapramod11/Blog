'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, X, Send, CheckCircle2, Sun, Moon } from 'lucide-react';
import { useRouter } from 'next/navigation';

const CATEGORIES = ['All', 'Tech', 'Design', 'Productivity', 'Career'];

export default function Header({ activeCategory, onSelectCategory }) {
  const router = useRouter();
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    const delay = setTimeout(() => {
      setTheme(isDark ? 'dark' : 'light');
    }, 0);
    return () => clearTimeout(delay);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
    }
  };

  const handleCategoryClick = (category) => {
    const categoryValue = category === 'All' ? '' : category;
    if (onSelectCategory) {
      onSelectCategory(categoryValue);
    } else {
      router.push(`/?category=${encodeURIComponent(categoryValue)}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <>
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
                onClick={() => handleCategoryClick(category)}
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

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="rounded-xl p-2.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-all dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <Moon size={20} className="transition-transform duration-300 hover:rotate-12" /> : <Sun size={20} className="transition-transform duration-300 hover:rotate-45" />}
          </button>
          <a
            href="https://github.com/Aishwaryapramod11/Blog"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-slate-800 transition-all dark:bg-slate-800 dark:hover:bg-slate-700"
          >
            GitHub
          </a>
          <button
            onClick={() => setIsContactOpen(true)}
            className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-100 hover:shadow-lg hover:shadow-indigo-200 transition-all dark:shadow-none dark:hover:bg-indigo-700"
          >
            Get Started
          </button>
        </div>
      </div>

      {/* Mobile Categories scroll bar */}
      <div className="flex md:hidden border-t border-gray-50 bg-white/90 overflow-x-auto py-2 px-4 gap-2 scrollbar-none dark:border-slate-800/50 dark:bg-slate-900/90">
        {CATEGORIES.map(category => {
          const isActive = activeCategory === (category === 'All' ? '' : category);
          return (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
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

    {/* Contact / Get Started Modal */}
    {isContactOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-3xl border border-gray-100 bg-white p-8 shadow-2xl dark:border-slate-800 dark:bg-slate-900 animate-in zoom-in-95 duration-200 scrollbar-none">
          {/* Close Button */}
          <button
            onClick={() => {
              setIsContactOpen(false);
              setIsSubmitted(false);
              setFormData({ name: '', email: '', message: '' });
            }}
            className="absolute right-4 top-4 rounded-xl p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-slate-100 transition-colors"
          >
            <X size={18} />
          </button>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="text-left">
                <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Get Started with AuraBlog
                </h3>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  Fill out the form below and our team will get in touch with you shortly.
                </p>
              </div>

              <div className="space-y-1 text-left">
                <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-gray-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white transition-all dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500 dark:focus:bg-slate-900"
                />
              </div>

              <div className="space-y-1 text-left">
                <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-gray-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white transition-all dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500 dark:focus:bg-slate-900"
                />
              </div>

              <div className="space-y-1 text-left">
                <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Your Message / Inquiry
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we help you?"
                  className="w-full rounded-xl border border-gray-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white transition-all resize-none dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500 dark:focus:bg-slate-900"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3 text-sm font-bold text-white shadow-md shadow-indigo-100 hover:opacity-95 disabled:opacity-50 transition-all dark:shadow-none"
              >
                {isSubmitting ? (
                  <span>Submitting...</span>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="flex flex-col items-center py-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 mb-4">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Message Sent Successfully!
              </h3>
              <p className="mt-2 text-xs text-slate-500 max-w-xs dark:text-slate-400">
                Thank you, <strong>{formData.name}</strong>. Your inquiry has been received. We will contact you at <strong>{formData.email}</strong> soon!
              </p>
              <button
                onClick={() => {
                  setIsContactOpen(false);
                  setIsSubmitted(false);
                  setFormData({ name: '', email: '', message: '' });
                }}
                className="mt-6 rounded-xl bg-slate-100 px-6 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-200 transition-all dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Close Window
              </button>
            </div>
          )}
        </div>
      </div>
    )}
  </>
  );
}

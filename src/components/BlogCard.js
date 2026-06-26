import React from 'react';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const CATEGORY_STYLES = {
  Tech: 'bg-violet-50 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400',
  Design: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-950/40 dark:text-cyan-400',
  Productivity: 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400',
  Career: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400'
};

export default function BlogCard({ post }) {
  const { id, title, excerpt, category, author, date, readTime, coverImage } = post;

  const badgeStyle = CATEGORY_STYLES[category] || 'bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-400';

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 dark:border-slate-800/80 dark:bg-slate-900">
      {/* Cover Image */}
      <Link href={`/blog/${id}`} className="relative block aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={coverImage}
          alt={title}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/10 to-transparent pointer-events-none" />
      </Link>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        {/* Meta row: Category & Read Time */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase ${badgeStyle}`}>
            {category}
          </span>
          <div className="flex items-center gap-1 text-xs font-medium text-slate-400 dark:text-slate-500">
            <Clock size={12} />
            <span>{readTime}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="mb-2 text-lg font-bold leading-snug text-slate-950 group-hover:text-violet-600 transition-colors dark:text-white dark:group-hover:text-violet-400">
          <Link href={`/blog/${id}`}>{title}</Link>
        </h3>

        {/* Excerpt */}
        <p className="flex-1 text-sm leading-relaxed text-slate-500 line-clamp-3 mb-4 dark:text-slate-400">
          {excerpt}
        </p>

        {/* Divider */}
        <div className="h-px bg-gray-50 mb-4 dark:bg-slate-800/50" />

        {/* Footer row: Author details & Date */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={author.avatar}
              alt={author.name}
              className="h-8 w-8 rounded-full border border-gray-100 object-cover dark:border-slate-800"
            />
            <div className="text-left leading-tight">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {author.name}
              </p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500">
                {author.role}
              </p>
            </div>
          </div>
          <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            {date}
          </span>
        </div>

        {/* Dynamic Action Trigger (Link indicator) */}
        <div className="mt-4 flex justify-end">
          <Link
            href={`/blog/${id}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 group-hover:translate-x-1 transition-transform dark:text-indigo-400"
          >
            <span>Read Article</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </article>
  );
}

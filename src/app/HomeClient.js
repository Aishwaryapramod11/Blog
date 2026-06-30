'use client';

import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BlogCard from '@/components/BlogCard';
import SearchBar from '@/components/SearchBar';
import { Flame, Inbox } from 'lucide-react';

export default function HomeClient({ initialPosts, initialCategory = '', initialSearch = '' }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchInputValue, setSearchInputValue] = useState(initialSearch);
  const [searchTerm, setSearchTerm] = useState(initialSearch);

  // Debounce search input
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setSearchTerm(searchInputValue);
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchInputValue]);

  // Sync category and search query with URL search params
  useEffect(() => {
    const params = new URLSearchParams();
    if (activeCategory) params.set('category', activeCategory);
    if (searchTerm) params.set('search', searchTerm);
    
    const queryString = params.toString();
    const newUrl = queryString ? `${pathname}?${queryString}` : pathname;
    router.replace(newUrl, { scroll: false });
  }, [activeCategory, searchTerm, pathname, router]);

  // Fetch posts via client query (React Query)
  const { data: posts = [] } = useQuery({
    queryKey: ['posts', activeCategory, searchTerm],
    queryFn: async () => {
      const queryParams = new URLSearchParams();
      if (activeCategory) queryParams.append('category', activeCategory);
      if (searchTerm) queryParams.append('search', searchTerm);
      
      const res = await fetch(`/api/posts?${queryParams.toString()}`);
      if (!res.ok) throw new Error('Network response was not ok');
      return res.json();
    },
    initialData: () => {
      if (activeCategory === initialCategory && searchTerm === initialSearch) {
        return initialPosts;
      }
      return undefined;
    },
  });

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/50 dark:bg-slate-950">
      {/* Navigation */}
      <Header activeCategory={activeCategory} onSelectCategory={setActiveCategory} />

      {/* Main Body */}
      <main className="flex-1">
        {/* Banner Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 to-transparent py-16 sm:py-20 dark:from-slate-900/40">
          {/* Decorative mesh */}
          <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
            <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-indigo-400 to-violet-500 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72rem]"></div>
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
            {/* Tagline */}
            <div className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3.5 py-1.5 text-xs font-bold text-violet-700 uppercase tracking-wider dark:bg-violet-950/50 dark:text-violet-400">
              <Flame size={12} className="animate-pulse" />
              <span>Insights & Innovations</span>
            </div>

            {/* Core Titles */}
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white max-w-2xl leading-none">
              Explore the frontiers of software & design.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-500 max-w-xl dark:text-slate-400">
              A curation of articles covering Server-Side Rendering, modern styling architectures, engineering growth, and developer workflows.
            </p>

            {/* Search inputs */}
            <div className="mt-8 w-full flex justify-center px-2">
              <SearchBar value={searchInputValue} onChange={setSearchInputValue} />
            </div>
          </div>
        </section>

        {/* Blog Post List */}
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4 dark:border-slate-800/80">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              {activeCategory ? `${activeCategory} Articles` : 'Featured Publications'}
            </h2>
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
              Showing {posts.length} {posts.length === 1 ? 'article' : 'articles'}
            </span>
          </div>

          {posts.length === 0 ? (
            <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-slate-400 dark:bg-slate-800">
                <Inbox size={24} />
              </div>
              <h3 className="mt-4 text-sm font-bold text-slate-900 dark:text-white">No articles found</h3>
              <p className="mt-2 text-xs text-slate-500 max-w-xs dark:text-slate-400">
                We couldn&apos;t find any match for your search. Try adjusting your query or filters.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map(post => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

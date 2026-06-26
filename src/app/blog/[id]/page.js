import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BlogCard from '@/components/BlogCard';
import { MOCK_POSTS } from '@/data/posts';
import { Calendar, Clock, ArrowLeft, Heart, Share2, Sparkles } from 'lucide-react';

// Generate dynamic metadata for search engine optimization (SEO)
export async function generateMetadata({ params }) {
  const { id } = await params;
  const post = MOCK_POSTS.find(p => p.id === id);

  if (!post) {
    return {
      title: 'Post Not Found | AuraBlog',
      description: 'The requested article could not be found.',
    };
  }

  return {
    title: `${post.title} | AuraBlog`,
    description: post.excerpt,
    keywords: `${post.category.toLowerCase()}, nextjs, web development, design`,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverImage }],
    },
  };
}

export default async function Page({ params }) {
  const { id } = await params;
  const post = MOCK_POSTS.find(p => p.id === id);

  if (!post) {
    notFound();
  }

  // Fetch related posts (same category, excluding current post)
  const relatedPosts = MOCK_POSTS
    .filter(p => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  // If no related posts in same category, show any other posts
  const suggestions = relatedPosts.length > 0 
    ? relatedPosts 
    : MOCK_POSTS.filter(p => p.id !== post.id).slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/50 dark:bg-slate-950">
      {/* Navigation */}
      <Header />

      {/* Main Container */}
      <main className="flex-1">
        <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          {/* Breadcrumb / Back button */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors mb-8 dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft size={16} />
            <span>Back to archive</span>
          </Link>

          {/* Category Badge & Read Time */}
          <div className="flex items-center gap-3 mb-4">
            <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-violet-700 dark:bg-violet-950/40 dark:text-violet-400">
              {post.category}
            </span>
            <div className="flex items-center gap-1 text-xs font-medium text-slate-400 dark:text-slate-500">
              <Clock size={12} />
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl leading-tight mb-6 dark:text-white">
            {post.title}
          </h1>

          {/* Author info row */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-gray-100 py-4 mb-8 dark:border-slate-800/80">
            <div className="flex items-center gap-3">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="h-10 w-10 rounded-full border border-gray-100 object-cover dark:border-slate-800"
              />
              <div className="text-left leading-tight">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {post.author.name}
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  {post.author.role}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-semibold text-slate-400 dark:text-slate-500">
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                <span>{post.date}</span>
              </span>
            </div>
          </div>

          {/* Cover Image */}
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl bg-slate-100 mb-10 shadow-sm border border-gray-100/50 dark:border-slate-800/50">
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Article HTML Content */}
          <div 
            className="prose prose-slate max-w-none mb-16 dark:prose-invert prose-headings:font-bold prose-headings:tracking-tight prose-a:text-indigo-600 prose-code:rounded prose-code:bg-slate-100 prose-code:px-1 prose-code:py-0.5 prose-code:before:content-none prose-code:after:content-none dark:prose-code:bg-slate-800"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Share / Like utilities */}
          <div className="flex items-center justify-between border-t border-gray-100 pt-6 mb-16 dark:border-slate-800/80">
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-rose-500 transition-colors dark:text-slate-400">
                <Heart size={18} />
                <span>Like</span>
              </button>
              <button className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-indigo-500 transition-colors dark:text-slate-400">
                <Share2 size={18} />
                <span>Share</span>
              </button>
            </div>
          </div>

          {/* Recommended Posts Section */}
          <section className="border-t border-gray-100 pt-12 dark:border-slate-800/80">
            <div className="flex items-center gap-2 mb-8">
              <Sparkles size={18} className="text-violet-600 dark:text-violet-400" />
              <h2 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                Related Reading
              </h2>
            </div>
            
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {suggestions.map(item => (
                <BlogCard key={item.id} post={item} />
              ))}
            </div>
          </section>
        </article>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

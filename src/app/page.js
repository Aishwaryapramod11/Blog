import React from 'react';
import HomeClient from './HomeClient';
import { MOCK_POSTS } from '@/data/posts';

export const metadata = {
  title: 'AuraBlog | Discover Software Engineering & Design Insights',
  description: 'Explore highly curated technical articles, design system guidelines, productivity recommendations, and developer career advice built using Next.js Server-Side Rendering.',
  keywords: 'nextjs, tailwindcss, react query, developer blog, ssr blog',
};

export default async function Page({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const category = resolvedSearchParams?.category || '';
  const search = resolvedSearchParams?.search || '';

  // Directly supply initial data server-side to guarantee SEO-ready HTML (SSR)
  return (
    <HomeClient
      initialPosts={MOCK_POSTS}
      initialCategory={category}
      initialSearch={search}
    />
  );
}

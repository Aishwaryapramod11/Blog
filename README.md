# AuraBlog | Next.js Server-Side Rendered Blog Application

**AuraBlog** is a high-performance, search-engine-optimized, and responsive blog application developed using Next.js App Router, Tailwind CSS, and TanStack React Query.

---

## 🌟 Key Features

1. **Server-Side Rendering (SSR)**:
   - Homepage lists initial posts pre-rendered server-side for search engine bots (excellent SEO).
   - Dynamic individual routes pre-render detailed articles based on URL paths.
2. **TanStack React Query Caching**:
   - Query client deduplicates and caches asynchronous fetches on the client side.
   - Filter clicks or keyword search parameters trigger dynamic background fetching.
3. **Dynamic Routing & Metadata SEO**:
   - Customized meta titles, description text, and OpenGraph share previews are generated dynamically per article.
4. **Tailwind CSS Styling**:
   - Premium modern grid layout, glassmorphic header navigation tabs, and transitions.
   - Clean dark-theme toggles synced to prefers-color-scheme.
5. **Interactive Filtering**:
   - Debounced Search input to filter post contents in real-time.
   - Tab buttons to switch article categories (All, Tech, Design, Productivity, Career).

---

## 📂 Project Architecture

```bash
blog-app/
├── public/                  # Static assets
└── src/
    ├── app/
    │   ├── api/
    │   │   └── posts/
    │   │       └── route.js # Mock posts API endpoints
    │   ├── blog/
    │   │   └── [id]/
    │   │       └── page.js  # Dynamic post SSR detail pages
    │   ├── globals.css      # Core styles & Tailwind imports
    │   ├── layout.js        # Root layout with fonts & providers
    │   ├── providers.js     # React Query QueryClientProvider
    │   ├── HomeClient.js    # Client-side state coordinator
    │   └── page.js          # SSR Homepage entry point
    ├── components/
    │   ├── BlogCard.js      # Individual post preview card
    │   ├── Footer.js        # Site footer metadata
    │   ├── Header.js        # Site header navigation tabs
    │   └── SearchBar.js     # Real-time search query box
    └── data/
        └── posts.js         # Centralized database posts module
```

---

## 🛠️ Development Setup

Follow these steps to run the project locally:

```bash
# 1. Install dependencies
npm install

# 2. Start the local server
npm run dev

# 3. Compile optimized production bundles
npm run build

# 4. Preview the production build locally
npm run preview
```

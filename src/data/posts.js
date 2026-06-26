export const MOCK_POSTS = [
  {
    id: 'nextjs-15-future-server-components',
    title: 'Unlocking Next.js 15: The Future of Server Components',
    excerpt: 'Next.js continues to redefine modern web development. Discover how the latest rendering features and Server Actions speed up performance.',
    content: `
<p>Modern web development has evolved rapidly, and Next.js stands at the forefront of this shift. With the launch of Server Components, React developers can now load data directly on the server, significantly reducing the JavaScript bundle size shipped to the client.</p>

<h3>What are React Server Components (RSC)?</h3>
<p>React Server Components allow you to run components on the build server or during request time. By default, components inside Next.js App Router are Server Components. They enable direct queries to databases, server-side fetch calls, and faster initial page loads by delivering pre-rendered HTML straight to the browser.</p>

<h3>Key Benefits:</h3>
<ul>
  <li><strong>Reduced Bundle Size:</strong> Heavy libraries used on the server don't inflate the client-side bundle.</li>
  <li><strong>Improved SEO:</strong> Content is fully rendered on the server, making it easily indexable by search engines.</li>
  <li><strong>Data Fetching Ease:</strong> Fetching data feels synchronous and is co-located within the component layout itself.</li>
</ul>

<h3>Implementing Server Actions</h3>
<p>Server Actions allow client-side forms to execute code directly on the server without manually writing API endpoints. This simplifies form validations, mutations, and database entries, making your codebase clean and self-contained.</p>
    `,
    category: 'Tech',
    author: {
      name: 'Aishwarya Pramod',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      role: 'Staff Engineer'
    },
    date: 'June 24, 2026',
    readTime: '5 min read',
    coverImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800'
  },
  {
    id: 'mastering-tailwind-css-beyond-basics',
    title: 'Mastering Tailwind CSS: Beyond the Basics',
    excerpt: 'Learn how to leverage arbitrary variants, custom grid designs, and complex transitions to build pixel-perfect user interfaces.',
    content: `
<p>Tailwind CSS has become the industry standard utility-first CSS framework. But writing a list of class names is only the beginning. To write professional styles, we need to dive into custom grids, transitions, and flexible theme setups.</p>

<h3>Arbitrary Values & Custom Classes</h3>
<p>V3/V4 tailwind enables arbitrary syntax like <code>w-[450px]</code> or <code>bg-[#8b5cf6]</code>. While helpful for quick tweaks, the best approach is to define clean design tokens in <code>tailwind.config.js</code> or <code>globals.css</code> variables so that your palette remains harmonious.</p>

<h3>Creating Sleek Glassmorphism Effects</h3>
<p>To implement premium glass look inside Tailwind CSS, combine translucent backgrounds, backdrop blurs, and borders:</p>
<pre><code>bg-white/10 backdrop-blur-md border border-white/20</code></pre>
<p>This creates a smooth, floating overlay effect that looks beautiful on gradients.</p>

<h3>Leveraging Container Queries</h3>
<p>Modern responsive design is shifting away from screen-wide media queries towards component-level container queries. Using container plugins, components can scale layout states based on their container size rather than the browser window, facilitating modular dashboard panels.</p>
    `,
    category: 'Design',
    author: {
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      role: 'Lead UI/UX Designer'
    },
    date: 'June 22, 2026',
    readTime: '6 min read',
    coverImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800'
  },
  {
    id: 'productivity-stack-modern-web-developers',
    title: 'The Productivity Stack for Modern Web Developers',
    excerpt: 'A deep dive into the extensions, terminal settings, shell setups, and task trackers that keep top software engineers running efficiently.',
    content: `
<p>Productivity is more than just typing speed. It is about creating a frictionless development environment that handles repetitive actions and keeps you focused on building solutions.</p>

<h3>1. Shell & CLI Enhancements</h3>
<p>Transitioning from standard terminal outputs to styled shells like Zsh with Oh My Zsh or Starship theme displays git branches, active node version, and command execution status directly. Coupling this with aliases for common command parameters saves hours over a week.</p>

<h3>2. VS Code Power Utilities</h3>
<ul>
  <li><strong>GitLens:</strong> Visualize code authorship and blame details inline without switching to browser git logs.</li>
  <li><strong>Prettier & ESLint auto-format:</strong> Configure VS Code to format on save, maintaining consistent spacing automatically.</li>
  <li><strong>Console Ninja:</strong> Instantly outputs <code>console.log</code> details inline inside your editor without opening the browser inspector console.</li>
</ul>

<h3>3. Focused Time Boxing</h3>
<p>Adopting Pomodoro routines or using app blockers blocks distracting alerts during core programming blocks, helping you enter the flow state and stay there longer.</p>
    `,
    category: 'Productivity',
    author: {
      name: 'Marcus Brody',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      role: 'Engineering Manager'
    },
    date: 'June 20, 2026',
    readTime: '4 min read',
    coverImage: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800'
  },
  {
    id: 'navigating-first-developer-job-interview',
    title: 'Navigating Your First Developer Job Interview',
    excerpt: 'Tips from tech hiring managers on how to build a portfolio, tackle live coding, and convey system design insights.',
    content: `
<p>Landing your first software engineering position is exciting, but the technical interview process can feel intimidating. Understanding what interviewers look for can help you prepare effectively.</p>

<h3>Beyond the Code: Communication is Key</h3>
<p>Hiring teams don't just look for developers who can solve algorithms. They look for collaborators. When tackling a technical challenge, talk through your thought process out loud. State your assumptions, ask clarifying questions, and outline your approach before typing any code.</p>

<h3>How to Prepare:</h3>
<ol>
  <li><strong>Data Structures & Algorithms:</strong> Review common patterns (two-pointers, binary search, sliding windows).</li>
  <li><strong>System Design:</strong> Understand HTTP request lifecycles, database structures (SQL vs NoSQL), and cache methods.</li>
  <li><strong>Behavioral Questions:</strong> Prepare STAR (Situation, Task, Action, Result) stories highlighting teamwork or resolving code conflicts.</li>
</ol>

<h3>Showcasing Portfolio Quality</h3>
<p>Having a few highly polished repositories with detailed README instructions, tests, and clean architecture beats having dozens of simple fork projects. Interviewers appreciate seeing how you structure files, manage state, and handle errors.</p>
    `,
    category: 'Career',
    author: {
      name: 'Tanya Peterson',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
      role: 'Technical Recruiter'
    },
    date: 'June 17, 2026',
    readTime: '7 min read',
    coverImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800'
  },
  {
    id: 'practical-guide-react-query-caching',
    title: 'A Practical Guide to React Query & Caching',
    excerpt: 'Why manual state management is slow. Learn how React Query handles asynchronous states, caching, and background sync.',
    content: `
<p>Fetching data in React has historically involved verbose <code>useEffect</code> setups, manual loading state variables, and prop-drilling. TanStack React Query simplifies this by separating client state from server state.</p>

<h3>What is Server State?</h3>
<p>Unlike client state (like theme modes or open modals), server state is asynchronous, out of your direct control, and requires network calls to fetch or update. React Query treats this data as cached information that needs periodic validation.</p>

<h3>React Query Hooks:</h3>
<pre><code>const { data, isLoading, error } = useQuery({
  queryKey: ['posts'],
  queryFn: fetchPosts
});</code></pre>
<p>React Query automatically handles loading spinner states, refetches when the browser window regains focus, and deduplicates identical calls to prevent redundant requests.</p>

<h3>Optimistic Updates</h3>
<p>For operations like liking a post, React Query enables optimistic updates. The UI updates immediately as if the API call succeeded, and reverts back if the network call eventually fails, making interfaces feel instantaneous.</p>
    `,
    category: 'Tech',
    author: {
      name: 'Aishwarya Pramod',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      role: 'Staff Engineer'
    },
    date: 'June 14, 2026',
    readTime: '5 min read',
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800'
  },
  {
    id: 'designing-minimalist-portfolios-that-wow',
    title: 'Designing Minimalist Portfolios that Wow Recruiters',
    excerpt: 'Recruiters spend seconds on your site. Learn the visual rules of layouts, spacing, and font choices that keep them reading.',
    content: `
<p>Your portfolio is your digital calling card. However, adding too many graphics, complex loader animations, or massive text chunks can drive visitors away. A clean, minimalist approach is often more effective.</p>

<h3>Visual Hierarchy & Whitespace</h3>
<p>Whitespace is not empty space; it is a design element that guides the reader's eye. Ensure your headings have generous margins and separate different sections cleanly. Keep your typography restricted to two harmonious fonts—one for headings (like Outfit or Playfair Display) and one for readability in body text (like Inter or Roboto).</p>

<h3>Key Design Rules:</h3>
<ul>
  <li><strong>Keep it Fast:</strong> Compress image sizes. Slow portfolio loader screens cause visitors to leave before reading your achievements.</li>
  <li><strong>Direct Access:</strong> Place links to your resume, email, and GitHub repository immediately above the fold.</li>
  <li><strong>Highlight Real Impact:</strong> Instead of listing skills like "HTML, CSS", show screenshots of projects you built and describe the problems you solved.</li>
</ul>
    `,
    category: 'Design',
    author: {
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      role: 'Lead UI/UX Designer'
    },
    date: 'June 10, 2026',
    readTime: '4 min read',
    coverImage: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=800'
  }
];

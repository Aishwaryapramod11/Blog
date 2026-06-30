import { MOCK_POSTS } from '@/data/posts';

const MOCK_API_URL = process.env.NEXT_PUBLIC_MOCK_API_URL || 'https://my-json-server.typicode.com/Aishwaryapramod11/Blog';

/**
 * Fetches posts, supporting both external Mock API (e.g. mockapi.io) and local fallback.
 */
export async function getPosts({ category = '', search = '' } = {}) {
  if (MOCK_API_URL) {
    try {
      const queryParams = new URLSearchParams();
      // External API parameters might vary, standard mockapi.io filters using query params
      if (category) queryParams.append('category', category);
      if (search) queryParams.append('search', search);

      const res = await fetch(`${MOCK_API_URL}/posts?${queryParams.toString()}`, {
        next: { revalidate: 60 } // Cache for 60 seconds
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.error('External mock API fetch failed, falling back to mock data:', e);
    }
  }

  // Fallback data logic (SSR and local dev)
  let filtered = [...MOCK_POSTS];
  if (category) {
    filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }
  if (search) {
    const query = search.toLowerCase();
    filtered = filtered.filter(p => 
      p.title.toLowerCase().includes(query) || 
      p.excerpt.toLowerCase().includes(query) ||
      p.content.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    );
  }
  return filtered;
}

/**
 * Fetches a single post by ID.
 */
export async function getPostById(id) {
  if (MOCK_API_URL) {
    try {
      const res = await fetch(`${MOCK_API_URL}/posts/${id}`, {
        next: { revalidate: 60 }
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.error(`External mock API fetch for post ${id} failed, falling back:`, e);
    }
  }

  return MOCK_POSTS.find(p => p.id === id) || null;
}

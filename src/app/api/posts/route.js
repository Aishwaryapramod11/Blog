import { NextResponse } from 'next/server';
import { MOCK_POSTS } from '@/data/posts';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (id) {
    const post = MOCK_POSTS.find(p => p.id === id);
    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }
    return NextResponse.json(post);
  }

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';

  let filtered = [...MOCK_POSTS];

  if (category) {
    filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const query = search.toLowerCase();
    filtered = filtered.filter(p => 
      p.title.toLowerCase().includes(query) || 
      p.excerpt.toLowerCase().includes(query) ||
      p.content.toLowerCase().includes(query)
    );
  }

  return NextResponse.json(filtered);
}

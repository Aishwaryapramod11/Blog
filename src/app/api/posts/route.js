import { NextResponse } from 'next/server';
import { getPosts, getPostById } from '@/lib/api';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (id) {
    const post = await getPostById(id);
    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }
    return NextResponse.json(post);
  }

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';

  const filtered = await getPosts({ category, search });
  return NextResponse.json(filtered);
}

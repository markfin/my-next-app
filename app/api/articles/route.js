import { NextResponse } from 'next/server';
import { getArticles } from '../../../lib/getArticles';

export async function GET(req) {
  const url = new URL(req.url);
  const limit = parseInt(url.searchParams.get('limit') || '0', 10);
  const q = (url.searchParams.get('q') || '').toLowerCase();

  let articles = await getArticles();
  if (q) {
    articles = articles.filter(a => a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q));
  }
  if (limit > 0) articles = articles.slice(0, limit);

  return NextResponse.json(articles);
}

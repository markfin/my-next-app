// lib/article-data.js — derive data from getArticles.js to keep a single source of truth
import { getArticles } from './getArticles';

export async function getArticleIds() {
  const articles = await getArticles();
  return articles.map(a => a.id);
}

export async function getArticleById(id) {
  const articles = await getArticles();
  // simulate small delay to mimic database fetch
  await new Promise(resolve => setTimeout(resolve, 200));
  const found = articles.find(a => String(a.id) === String(id));
  if (!found) {
    return { title: 'Not found', content: 'Artikel tidak ditemukan.' };
  }
  // return expanded content for detail page
  return {
    title: found.title,
    content: `${found.summary} — Konten penuh untuk artikel ${found.id}.`,
  };
}
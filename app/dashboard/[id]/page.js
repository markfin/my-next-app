import { getArticleById, getArticleIds } from '../../../lib/article-data';

export const revalidate = 60; // ISR: revalidate this page every 60 seconds

export async function generateStaticParams() {
  const ids = await getArticleIds();
  return ids.map(id => ({ id: String(id) }));
}

export default async function DashboardItemPage({ params }) {
  // `params` can be a thenable in App Router — await it before accessing properties
  const p = await params;
  const { id } = p;
  const article = await getArticleById(id);

  return (
    <div>
      <h2>{article.title}</h2>
      <article>
        <p>{article.content}</p>
      </article>
    </div>
  );
}

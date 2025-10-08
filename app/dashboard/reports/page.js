import { getArticles } from '../../../lib/getArticles';
import Link from 'next/link';

const PAGE_SIZE = 2;

export default async function ReportsPage({ searchParams }) {
  // `searchParams` can be a thenable in Next.js App Router — await it before use
  const sp = await searchParams;
  const page = parseInt(sp?.page || '1', 10);
  const q = (sp?.q || '').toLowerCase();

  let articles = await getArticles();

  if (q) {
    articles = articles.filter(a => a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q));
  }

  const total = articles.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const pageItems = articles.slice(start, start + PAGE_SIZE);

  return (
    <div>
      <h1>Reports</h1>
      <p>Daftar artikel (menggunakan data dump dari lib/getArticles.js):</p>

      <form method="get" style={{ marginBottom: 12 }}>
        <input name="q" defaultValue={sp?.q || ''} placeholder="Cari..." />
        <button type="submit">Search</button>
      </form>

      <ul className="reports-list">
        {pageItems.map(a => (
          <li key={a.id} className="reports-item">
            <h3>
              <Link href={`/dashboard/${a.id}`} className="reports-link">{a.title}</Link>
            </h3>
            <p>{a.summary}</p>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: 12 }}>
        Page {page} of {totalPages}
        <div className="pagination" style={{ marginTop: 8 }}>
          <Link href={`?page=${page - 1}${q ? `&q=${encodeURIComponent(q)}` : ''}`} aria-disabled={page <= 1}>
            Previous
          </Link>
          <Link href={`?page=${page + 1}${q ? `&q=${encodeURIComponent(q)}` : ''}`} aria-disabled={page >= totalPages}>
            Next
          </Link>
        </div>
      </div>
    </div>
  );
}

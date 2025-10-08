import Link from 'next/link';
import { getArticles } from '../lib/getArticles';
import HeaderSearch from './HeaderSearch';

export default async function DashboardHeader() {
  // Server component: fetch latest articles on the server so markup matches on SSR/CSR
  const articles = await getArticles();
  const latest = articles.slice(0, 3);

  return (
    <header className="dashboard-header">
      <nav className="header-nav">
        <Link href="/">Home</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/dashboard/reports">Reports</Link>
      </nav>

      <div className="header-search">
        <HeaderSearch />
      </div>

      <div className="header-news">
        {/* <strong>Latest</strong> */}
        <ul>
          {latest.map(n => (
            <li key={n.id}><Link href={`/dashboard/${n.id}`}>{n.title}</Link></li>
          ))}
        </ul>
      </div>
    </header>
  );
}

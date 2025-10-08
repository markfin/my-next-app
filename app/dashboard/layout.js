import './styles.css';
import DashboardHeader from '../../components/DashboardHeader';
import DashboardNav from '../../components/DashboardNav';

export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard-root">
      <DashboardHeader />
      <aside className="dashboard-sidebar">
        <a href="/" className="sidebar-logo" title="Home">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2" />
            <path d="M2 12h20M12 2v20" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="logo-label">MyApp</span>
        </a>
        <nav className="dashboard-nav">
          <DashboardNav />
        </nav>
      </aside>
      <main className="dashboard-main">{children}</main>
    </div>
  );
}

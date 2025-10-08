"use client";

import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { Home, FileText, File, BarChart2 } from 'react-feather';

function NavLink({ href, label, active, children }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);

  async function handleLabelClick(e) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      await router.push(href);
    } finally {
      setLoading(false);
    }
  }

  function handleIconClick(e) {
    e.preventDefault();
    setExpanded(prev => !prev);
  }

  return (
    <div className={`dashboard-link ${active ? 'active' : ''} ${expanded ? 'expanded' : ''}`} title={label} aria-label={label}>
      <button className="link-icon-button" onClick={handleIconClick} aria-label={label}>
        {children}
      </button>
      <a href={href} onClick={handleLabelClick} className="link-label" aria-hidden={expanded ? 'false' : 'true'}>
        {label}
        {loading && <span className="nav-spinner" aria-hidden>⏳</span>}
      </a>
    </div>
  );
}

export default function DashboardNav() {
  const pathname = usePathname();

  const links = [
    { href: '/dashboard', label: 'Overview', icon: 'home' },
    { href: '/dashboard/reports', label: 'Reports', icon: 'report' },
    { href: '/dashboard/1', label: 'Item 1', icon: 'file' },
    { href: '/dashboard/2', label: 'Item 2', icon: 'file' },
  ];

  return (
    <>
      {links.map((l) => (
        <NavLink key={l.href} href={l.href} label={l.label} active={pathname === l.href}>
          <span className="link-icon" aria-hidden>
            {l.icon === 'home' && <Home size={16} />}
            {l.icon === 'report' && <BarChart2 size={16} />}
            {l.icon === 'file' && <File size={16} />}
            {/* fallback */}
            {l.icon === 'file' && <FileText size={16} />}
          </span>
        </NavLink>
      ))}
    </>
  );
}

"use client";

import { useState } from 'react';

export default function HeaderSearch() {
  const [q, setQ] = useState('');

  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari artikel..." />
      <a href={`/dashboard/reports?q=${encodeURIComponent(q)}`} className="search-button">Search</a>
    </div>
  );
}

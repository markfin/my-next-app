// lib/getArticles.js

export async function getArticles() {
  // Simulasikan penundaan jaringan (seperti koneksi ke database)
  await new Promise(resolve => setTimeout(resolve, 1000)); 
  
  return [
    { id: 1, title: 'Next.js dan Dunia AI', summary: 'Framework Next.js terus berkembang dengan fitur-fitur baru.' },
    { id: 2, title: 'Mengapa SSG Penting untuk SEO?', summary: 'Static Site Generation memberikan performa yang luar biasa.' },
    { id: 3, title: 'Pengenalan Server Components', summary: 'Cara baru React menangani data dan rendering.' },
  ];
}
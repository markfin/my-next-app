// app/articles/[id]/page.js

import { getArticleIds, getArticleById } from "@/lib/article-data"; 
// export default async function ArticlePage({ params }) {
//   const { id } = params;

//   // Contoh: ambil data artikel berdasarkan ID
//   const article = await getArticleById(id);

//   return (
//     <main>
//       <h1>{article.title}</h1>
//       <p>{article.content}</p>
//     </main>
//   );
// }

/////////////////////////////////////////////////


// 1. FUNGSI WAJIB UNTUK SSG PADA RUTE DINAMIS
export async function generateStaticParams() {
  const ids = await getArticleIds();
  
  // Fungsi harus mengembalikan array of objects, 
  // di mana nama kunci harus sesuai dengan nama folder dinamis ([id])
  return ids.map((id) => ({
    id: String(id), 
  }));
}

// 2. SERVER COMPONENT DYNAMIC ROUTE
export default async function ArticlePage({ params }) {
  const { id } = params;

  // Next.js tahu untuk tidak memanggil fungsi ini saat SSG sudah dibuat
  const article = await getArticleById(id); 

  return (
    <main style={{ padding: '20px' }}>
      <h1>{article.title}</h1>
      <p>{article.content}</p>
    </main>
  );
}
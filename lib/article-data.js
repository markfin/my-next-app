// lib/article-data.js (Contoh)
export async function getArticleIds() {
  // Simulasikan ID yang didapat dari database saat build time
  return [1, 2, 3]; 
}

export async function getArticleById(id) {
  // Simulasikan fetch data detail artikel
  await new Promise(resolve => setTimeout(resolve, 500)); 
  return {
    title: `Artikel No. ${id}`,
    content: `Ini adalah konten detail lengkap untuk Artikel ID ${id}.`,
  };
}
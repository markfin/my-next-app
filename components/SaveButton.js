// components/SaveButton.js
"use client";

import { useState } from "react";

export default function SaveButton() {
  const [saved, setSaved] = useState(false);

  const handleClick = () => {
    setSaved(true);
    // Tambahkan logika penyimpanan data di sini jika diperlukan
  };

  return (
    <button onClick={handleClick} disabled={saved}>
      {saved ? "✅ Tersimpan" : "💾 Simpan"}
    </button>
  );
}
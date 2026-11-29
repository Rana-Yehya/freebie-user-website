"use client";

import { useEffect, useState } from "react";

export default function HomeSubtitle() {
  const [isArabic, setIsArabic] = useState(false);
  useEffect(() => {
    const syncLanguage = () => setIsArabic(document.cookie.includes("freebie_language=ar"));
    syncLanguage();
    window.addEventListener("freebie-cart-change", syncLanguage);
    return () => window.removeEventListener("freebie-cart-change", syncLanguage);
  }, []);

  return <p data-animate="text" className="text-base text-slate-600 sm:text-lg">{isArabic ? "انشروا الفرح في كل مناسبة" : "Thoughtful gifts and delightful little finds for every occasion."}</p>;
}

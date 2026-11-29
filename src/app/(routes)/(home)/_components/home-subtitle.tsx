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

  return <p data-animate="text" className="text-lg text-white">{isArabic ? "انشروا الفرح في كل مناسبة" : "Spread joy in every occasion"}</p>;
}

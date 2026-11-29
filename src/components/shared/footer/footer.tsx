"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FooterSocialMediaIcon } from "./social-media-icon";

export default function Footer() {
  const [isArabic, setIsArabic] = useState(false);
  useEffect(() => {
    const syncLanguage = () => setIsArabic(document.cookie.includes("freebie_language=ar"));
    const frame = requestAnimationFrame(syncLanguage);
    window.addEventListener("freebie-cart-change", syncLanguage);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("freebie-cart-change", syncLanguage);
    };
  }, []);

  const links = isArabic
    ? [["الرئيسية", "/"], ["الأقسام", "/category"], ["المنتجات", "/product/search"], ["من نحن", "/about-us"], ["الأسئلة الشائعة", "/faq"], ["الخصوصية", "/privacy-policy"], ["الشروط", "/terms-of-service"], ["تواصل معنا", "/contact-us"]]
    : [["Home", "/"], ["Categories", "/category"], ["Products", "/product/search"], ["About us", "/about-us"], ["FAQ", "/faq"], ["Privacy", "/privacy-policy"], ["Terms", "/terms-of-service"], ["Contact", "/contact-us"]];

  return (
    <footer className="border-t border-amber-100 bg-[#fffdf7] dark:bg-neutral-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="max-w-md">
          <Link href="/" className="text-2xl font-bold text-slate-900 dark:text-white">Freebie<span className="text-amber-500">.</span></Link>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-neutral-400">{isArabic ? "معكم في كل مناسبة، نصنع لحظات مليئة بالفرح والهدايا اللطيفة." : "With you for every occasion, bringing joy through thoughtful little gifts."}</p>
          <div className="mt-5"><FooterSocialMediaIcon /></div>
        </div>
        <nav aria-label={isArabic ? "روابط الموقع" : "Site links"}>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-slate-700 dark:text-neutral-300">
            {links.map(([label, href]) => <li key={href}><Link href={href} className="transition hover:text-amber-700">{label}</Link></li>)}
          </ul>
        </nav>
      </div>
      <div className="border-t border-amber-100 px-4 py-5 text-center text-xs text-slate-500 dark:border-neutral-800 dark:text-neutral-500">
        © {new Date().getFullYear()} Freebie Gifts. {isArabic ? "جميع الحقوق محفوظة." : "All rights reserved."}
      </div>
    </footer>
  );
}

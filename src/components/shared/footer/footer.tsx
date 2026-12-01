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

  const groups = isArabic
    ? [{ title: "اكتشف", links: [["الرئيسية", "/"], ["الأقسام", "/category"], ["المنتجات", "/product/search"]] }, { title: "معلومات", links: [["من نحن", "/about-us"], ["الأسئلة الشائعة", "/faq"], ["تواصل معنا", "/contact-us"]] }, { title: "السياسات", links: [["الخصوصية", "/privacy-policy"], ["الشروط", "/terms-of-service"]] }]
    : [{ title: "Discover", links: [["Home", "/"], ["Categories", "/category"], ["Products", "/product/search"]] }, { title: "About Freebie", links: [["About us", "/about-us"], ["FAQ", "/faq"], ["Contact", "/contact-us"]] }, { title: "Policies", links: [["Privacy", "/privacy-policy"], ["Terms", "/terms-of-service"]] }];

  return (
    <footer className="border-t border-neutral-800 bg-neutral-950 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6 lg:flex-row lg:items-start lg:gap-16 lg:px-8">
        <div className="max-w-md shrink-0 lg:w-1/3">
          <Link href="/" className="text-2xl font-bold text-white">Freebie<span className="text-amber-400">.</span></Link>
          <p className="mt-3 text-sm leading-6 text-neutral-400">{isArabic ? "معكم في كل مناسبة، نصنع لحظات مليئة بالفرح والهدايا اللطيفة." : "With you for every occasion, bringing joy through thoughtful little gifts."}</p>
          <div className="mt-5"><FooterSocialMediaIcon isArabic={isArabic} /></div>
        </div>
        <nav aria-label={isArabic ? "روابط الموقع" : "Site links"} className="grid flex-1 grid-cols-2 gap-8 sm:grid-cols-3">
          {groups.map((group) => <section key={group.title}>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-amber-300">{group.title}</h2>
            <ul className="flex flex-col gap-3 text-sm font-medium text-neutral-300">
              {group.links.map(([label, href]) => <li key={href}><Link href={href} className="transition hover:text-amber-300">{label}</Link></li>)}
            </ul>
          </section>)}
        </nav>
      </div>
      <div className="border-t border-neutral-800 px-4 py-5 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} Freebie Gifts. {isArabic ? "جميع الحقوق محفوظة." : "All rights reserved."}
      </div>
    </footer>
  );
}

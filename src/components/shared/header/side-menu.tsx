"use client";

import Image from "next/image";
import Link from "next/link";
import { sidebarItems } from "./header-items";
import { useEffect, useState } from "react";

export default function SideMenu({ onClick, language = "en" }: { onClick: () => void; language?: string }) {
  const isArabic = language === "ar";
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Small delay to ensure the DOM is ready
    requestAnimationFrame(() => {
      setIsVisible(true);
    });
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClick();
    }, 300);
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        onClick={handleClose}
      />

      {/* Sidebar */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={isArabic ? "قائمة التنقل" : "Navigation menu"}
        className={`bg-white border-r border-slate-200 w-full h-full flex flex-col fixed top-0 left-0 max-w-[264px] py-6 overflow-y-auto z-50 shadow-2xl shadow-slate-900/20 transition-transform duration-300 ease-out will-change-transform ${
          isVisible ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <style jsx>{`
          aside::-webkit-scrollbar {
            display: none;
          }
        `}</style>

        {/* Header */}
        <div className="flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" width={40} height={40} className="h-10 w-10 object-contain" alt="Freebie bee and gift logo" />
            <div className="text-base text-slate-600 font-semibold">
              {isArabic ? "فريبي" : "Freebie"}
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Collapse sidebar"
            className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded p-1 hover:bg-slate-100 transition-colors"
          >
            <Image
              src="/arrow-double-left.svg"
              width={20}
              height={20}
              className="w-5 h-5"
              style={{
                filter:
                  "invert(21%) sepia(61%) saturate(343%) hue-rotate(175deg) brightness(93%) contrast(89%)",
              }}
              alt="Close"
            />
          </button>
        </div>

        <hr className="my-6 border-slate-200" />

        {/* Navigation */}
        <nav aria-label="Primary sidebar navigation" className="flex-1 px-3">
          <ul className="space-y-0.5 text-sm text-slate-700 font-medium">
            {sidebarItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  aria-current={item.current ? "page" : undefined}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition-all duration-200 hover:text-slate-900 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  onClick={handleClose}
                >
                    {isArabic ? ({ Home: "الرئيسية", About: "من نحن", Products: "المنتجات", "Contact Us": "تواصل معنا" }[item.name] ?? item.name) : item.name}
                </Link>
              </li>
            ))}
            <li><Link href="/category" onClick={handleClose} className="flex items-center px-3 py-2.5 rounded-lg hover:bg-amber-50">{isArabic ? "كل الأقسام" : "All categories"}</Link></li>
            <li><Link href="/cart" onClick={handleClose} className="flex items-center px-3 py-2.5 rounded-lg hover:bg-amber-50">{isArabic ? "سلة التسوق" : "Shopping cart"}</Link></li>
            <li><a href="https://wa.me/?text=Hello%20Freebie" target="_blank" rel="noreferrer" onClick={handleClose} className="flex items-center px-3 py-2.5 rounded-lg bg-[#f8c928] text-slate-900">{isArabic ? "تحدث معنا على واتساب" : "Chat on WhatsApp"}</a></li>
          </ul>
        </nav>

      </aside>
    </>
  );
}

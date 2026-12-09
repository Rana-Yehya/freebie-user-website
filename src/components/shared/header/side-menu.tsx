"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebarItems } from "./header-items";
import { useEffect, useState } from "react";

type SideMenuProps = {
  onClick: () => void;
  language: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onChangeLanguage: (language: string) => void;
};

export default function SideMenu({
  onClick,
  language,
  isDark,
  onToggleTheme,
  onChangeLanguage,
}: SideMenuProps) {
  const isArabic = language === "ar";
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setIsVisible(true));
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClick, 250);
  };

  const labels: Record<string, string> = {
    Home: "الرئيسية",
    About: "من نحن",
    Products: "المنتجات",
    "Contact Us": "تواصل معنا",
  };
  const themeLabel = isArabic
    ? isDark
      ? "الوضع الداكن"
      : "الوضع الفاتح"
    : isDark
      ? "Dark theme"
      : "Light theme";

  return (
    <>
      <button
        type="button"
        aria-label={isArabic ? "إغلاق القائمة" : "Close navigation menu"}
        className={`fixed inset-0 z-40 bg-black/35 backdrop-blur-sm transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
        onClick={handleClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={isArabic ? "قائمة التنقل" : "Navigation menu"}
        dir={isArabic ? "rtl" : "ltr"}
        className={`fixed inset-y-0 z-50 flex w-[min(86vw,320px)] flex-col overflow-y-auto bg-white py-6 shadow-2xl transition-transform duration-300 ease-out dark:bg-[#242118] ${isArabic ? "right-0 border-l" : "left-0 border-r"} border-slate-200 dark:border-white/10 ${isVisible ? "translate-x-0" : isArabic ? "translate-x-full" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-5">
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              width={40}
              height={40}
              className="size-10 object-contain"
              alt="Freebie Gifts"
            />
            <span className="font-semibold text-slate-800 dark:text-white">
              {isArabic ? "فريبي" : "Freebie"}
            </span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={isArabic ? "إغلاق" : "Close menu"}
            className="rounded-lg p-2 text-xl leading-none text-slate-600 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:text-slate-200 dark:hover:bg-white/10"
          >
            ×
          </button>
        </div>
        <div className="my-5 border-t border-slate-200 dark:border-white/10" />
        <nav
          aria-label={isArabic ? "التنقل الرئيسي" : "Primary navigation"}
          className="flex-1 px-3"
        >
          <ul className="flex flex-col gap-1 text-sm font-medium">
            {sidebarItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={handleClose}
                    className={`flex items-center rounded-xl px-3 py-3 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${active ? "bg-amber-100 font-bold text-amber-950 dark:bg-amber-300/15 dark:text-amber-200" : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/5"}`}
                  >
                    {isArabic ? (labels[item.name] ?? item.name) : item.name}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/category"
                onClick={handleClose}
                aria-current={
                  pathname === "/category" || pathname.startsWith("/category/")
                    ? "page"
                    : undefined
                }
                className={`flex rounded-xl px-3 py-3 ${pathname === "/category" || pathname.startsWith("/category/") ? "bg-amber-100 font-bold text-amber-950 dark:bg-amber-300/15 dark:text-amber-200" : "text-slate-700 hover:bg-amber-50 dark:text-slate-200 dark:hover:bg-white/5"}`}
              >
                {isArabic ? "كل الأقسام" : "All categories"}
              </Link>
            </li>
            <li>
              <Link
                href="/cart"
                onClick={handleClose}
                aria-current={pathname === "/cart" ? "page" : undefined}
                className={`flex rounded-xl px-3 py-3 ${pathname === "/cart" ? "bg-amber-100 font-bold text-amber-950 dark:bg-amber-300/15 dark:text-amber-200" : "text-slate-700 hover:bg-amber-50 dark:text-slate-200 dark:hover:bg-white/5"}`}
              >
                {isArabic ? "سلة التسوق" : "Shopping cart"}
              </Link>
            </li>
            {/* <li>
              <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_PHONE_NUMBER}?text=Hello%20Freebie`}
                target="_blank"
                rel="noreferrer"
                onClick={handleClose}
                className="mt-2 flex rounded-xl bg-[#f8c928] px-3 py-3 font-bold text-slate-900"
              >
                {isArabic ? "تحدث معنا على واتساب" : "Chat on WhatsApp"}
              </a>
            </li> */}
          </ul>
        </nav>
        <section
          className="mt-6 border-t border-slate-200 px-5 pt-5 dark:border-white/10"
          aria-label={isArabic ? "إعدادات العرض" : "Display settings"}
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-500">
            {isArabic ? "الإعدادات" : "Settings"}
          </p>
          <div className="flex flex-col gap-2">
            {/* <button type="button" onClick={onToggleTheme} className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:border-white/10 dark:text-white dark:hover:bg-white/5"><span>{isArabic ? "المظهر" : "Theme"}</span><span>{themeLabel}</span></button> */}
            <div
              className="grid grid-cols-2 gap-2"
              role="group"
              aria-label={isArabic ? "اختيار اللغة" : "Choose language"}
            >
              <button
                type="button"
                aria-pressed={language === "en"}
                onClick={() => onChangeLanguage("en")}
                className={`rounded-xl border px-3 py-2.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${language === "en" ? "border-amber-500 bg-amber-50 text-amber-950" : "border-slate-200 text-slate-700 dark:border-white/10 dark:text-slate-200"}`}
              >
                English
              </button>
              <button
                type="button"
                aria-pressed={language === "ar"}
                onClick={() => onChangeLanguage("ar")}
                className={`rounded-xl border px-3 py-2.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${language === "ar" ? "border-amber-500 bg-amber-50 text-amber-950" : "border-slate-200 text-slate-700 dark:border-white/10 dark:text-slate-200"}`}
              >
                العربية
              </button>
            </div>
          </div>
        </section>
      </aside>
    </>
  );
}

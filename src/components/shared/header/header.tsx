"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import HeaderNavItem from "./header-nav-item";
import OrderDock from "./order-dock";
import SideMenu from "./side-menu";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuClicked, setMenuClicked] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [language, setLanguage] = useState("en");
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    const dark = document.cookie.includes("freebie_theme=dark");
    const lang = document.cookie.includes("freebie_language=ar") ? "ar" : "en";
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    const frame = requestAnimationFrame(() => {
      setIsDark(dark);
      setLanguage(lang);
    });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    document.cookie = `freebie_theme=${next ? "dark" : "light"}; path=/; max-age=31536000; samesite=lax`;
  };

  const toggleLanguage = () => {
    const next = language === "en" ? "ar" : "en";
    setLanguage(next);
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    document.cookie = `freebie_language=${next}; path=/; max-age=31536000; samesite=lax`;
    window.dispatchEvent(new Event("freebie-cart-change"));
  };

  return (
    <>
      <header className={`fixed left-0 top-0 z-40 w-full transition-all duration-300 ${scrolled ? "rounded-b-2xl bg-white/90 shadow-sm backdrop-blur-md" : "bg-transparent"}`}>
        <div className="mx-auto max-w-7xl px-5 py-2.5">
          <div className="flex items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
            <Link href="/" title="Freebie home" className="flex size-12 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-105">
              <Image src="/logo.png" alt="Freebie Gifts home" width={40} height={40} className="max-h-10 max-w-10 object-contain" />
            </Link>
            <nav aria-label="Main navigation" className="hidden justify-center lg:flex">
              <ul className="flex items-center gap-1">
                <li><HeaderNavItem href="/" title={language === "ar" ? "الرئيسية" : "Home"} scrolled={scrolled} /></li>
                <li><HeaderNavItem href="/about-us" title={language === "ar" ? "من نحن" : "About"} scrolled={scrolled} /></li>
                <li><HeaderNavItem href="/product/search" title={language === "ar" ? "المنتجات" : "Products"} scrolled={scrolled} /></li>
                <li><HeaderNavItem href="/contact-us" title={language === "ar" ? "تواصل معنا" : "Contact Us"} scrolled={scrolled} /></li>
              </ul>
            </nav>
            <div className="flex items-center justify-self-end gap-2">
              <a href="https://wa.me/?text=Hello%20Freebie" target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp" className="inline-flex size-9 items-center justify-center rounded-full bg-[#f8c928] text-[10px] font-extrabold text-slate-900">WA</a>
              <button type="button" onClick={toggleTheme} aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"} className="rounded-full border border-amber-200 bg-[#fffaf0] px-3 py-2 text-xs font-bold text-slate-800">{language === "ar" ? (isDark ? "الوضع الفاتح" : "الوضع الداكن") : isDark ? "Light" : "Dark"}</button>
              <button type="button" onClick={toggleLanguage} aria-label={language === "ar" ? "Switch language to English" : "تغيير اللغة إلى العربية"} className="rounded-full border border-amber-200 bg-[#fffaf0] px-3 py-2 text-xs font-bold text-slate-800">{language === "ar" ? "EN" : "عربي"}</button>
              <Link href="/cart" aria-label={language === "ar" ? "سلة التسوق" : "Shopping cart"} className="rounded-full p-2 hover:bg-amber-100"><Image src="/cart.svg" alt="" width={20} height={20} /></Link>
              <button type="button" aria-label="Open menu" title="Open menu" onClick={() => setMenuClicked(true)} className="rounded-full p-2 hover:bg-slate-100 lg:hidden"><Image src="/menu.svg" alt="" width={24} height={24} /></button>
            </div>
          </div>
        </div>
      </header>
      {menuClicked && <SideMenu language={language} onClick={() => setMenuClicked(false)} />}
      {pathname !== "/cart" && <OrderDock />}
    </>
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "./store-provider";
import { CartPanel } from "./cart";
import { whatsapp } from "@/lib/config";
function ThemeIcon({ dark }: { dark: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {dark ? (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </>
      ) : (
        <path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z" />
      )}
    </svg>
  );
}
export function Header() {
  const { tr, lang, setLang, dark, setDark, count } = useStore(),
    [open, setOpen] = useState(false),
    [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  // Bridge previously shared hash URLs to native Next.js routes.
  useEffect(() => {
    const hash = location.hash;
    const m = hash.match(/^#\/store(?:\/(.*))?$/);
    if (!m) return;
    const route = m[1] || "";
    const mapped: Record<string, string> = {
      "": "/",
      home: "/",
      products: "/product/search",
      categories: "/category",
      cart: "/cart",
      about: "/about-us",
      privacy: "/privacy-policy",
      terms: "/terms-of-service",
      faq: "/faq",
      "occasion/ramadan": "/occasions/ramadan",
    };
    const target =
      mapped[route] ||
      (route.startsWith("product/")
        ? "/" + route
        : route.startsWith("collection/")
          ? "/product/search?categoryId=" + encodeURIComponent(route.slice(11))
          : "/");
    location.replace(target);
  }, []);

  const links = [
    ["/", tr("Home", "الرئيسية")],
    ["/about-us", tr("About", "عنّا")],
    ["/product/search", tr("Products", "المنتجات")],
    ["/category", tr("Categories", "الأقسام")],
  ];
  return (
    <header className={"site-header " + (scrolled ? "scrolled" : "")}>
      <div className="header-inner">
        <Link href="/" className="brand">
          <img src="/assets/logo.png" alt="" width="32" height="32" />
          Freebie<span>.</span>
        </Link>
        <nav aria-label={tr("Main navigation", "التنقل الرئيسي")}>
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-tools">
          {whatsapp() && (
            <a
              href={whatsapp()}
              className="circle wa"
              aria-label="WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/wa.svg"
                alt="WhatsApp"
                width="22"
                height="22"
                color="#FFFFFF"
              />
            </a>
          )}
          <button
            className="circle"
            aria-label={lang === "en" ? "العربية" : "English"}
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
          >
            <img src="/globe.svg" alt="" width="22" height="22" />
          </button>
          <button
            className="circle"
            aria-label={tr("Change theme", "تغيير المظهر")}
            onClick={setDark}
          >
            <ThemeIcon dark={dark} />
          </button>
          <button
            className="circle bag"
            aria-label={tr("Shopping cart", "سلة التسوق")}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <img src="/cart.svg" width="22" height="22" alt="" />
            {count > 0 && <span>{count}</span>}
          </button>
        </div>
        {open && (
          <aside className="mini-cart">
            <button
              className="close"
              onClick={() => setOpen(false)}
              aria-label={tr("Close cart", "إغلاق السلة")}
            >
              ×
            </button>
            <CartPanel mini />
          </aside>
        )}
      </div>
    </header>
  );
}
export function Footer() {
  const { tr } = useStore();
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link href="/" className="brand">
            Freebie<span>.</span>
          </Link>
          <p>
            {tr(
              "With you for every occasion, bringing joy through thoughtful little gifts.",
              "معاك في كل مناسبة، بنرسم الفرحة بهدايا صغيرة من القلب.",
            )}
          </p>
          <a
            href="https://linktr.ee/freebiegiftsofficial"
            target="_blank"
            rel="noopener noreferrer"
          >
            {tr("All our socials", "كل حساباتنا")}
          </a>
        </div>
        <div>
          <h3>{tr("Discover", "اكتشف")}</h3>
          <Link href="/">{tr("Home", "الرئيسية")}</Link>
          <Link href="/category">{tr("Categories", "الأقسام")}</Link>
          <Link href="/product/search">{tr("Products", "المنتجات")}</Link>
        </div>
        <div>
          <h3>{tr("About Freebie", "عن فريبي")}</h3>
          <Link href="/about-us">{tr("About us", "عنّا")}</Link>
          <Link href="/faq">{tr("FAQ", "الأسئلة الشائعة")}</Link>
        </div>
        <div>
          <h3>{tr("Policies", "السياسات")}</h3>
          <Link href="/privacy-policy">{tr("Privacy", "الخصوصية")}</Link>
          <Link href="/terms-of-service">{tr("Terms", "الشروط")}</Link>
        </div>
      </div>
      <p className="copyright">
        © 2026 Freebie Gifts.{" "}
        {tr("All rights reserved.", "جميع الحقوق محفوظة.")}
      </p>
    </footer>
  );
}

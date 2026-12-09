"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import HeaderNavItem from "./header-nav-item";
import { readClientCart } from "@/lib/client-cart";
import OrderDock from "./order-dock";
import SideMenu from "./side-menu";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuClicked, setMenuClicked] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [language, setLanguage] = useState("en");
  const [cartCount, setCartCount] = useState(0);
  const [orderDockVisible, setOrderDockVisible] = useState(true);
  const [cartOpenRequest, setCartOpenRequest] = useState(0);
  const pathname = usePathname();
  const router = useRouter();
  const isArabic = language === "ar";
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);

  useEffect(() => {
    const syncCartCount = () =>
      setCartCount(
        readClientCart().reduce((count, item) => count + item.quantity, 0),
      );
    syncCartCount();
    window.addEventListener("freebie-cart-change", syncCartCount);
    return () =>
      window.removeEventListener("freebie-cart-change", syncCartCount);
  }, []);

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

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    document.cookie = `freebie_theme=${next ? "dark" : "light"}; path=/; max-age=31536000; samesite=lax`;
    window.dispatchEvent(new Event("freebie-cart-change"));
  };

  const changeLanguage = (next: string) => {
    setLanguage(next);
    setLanguageMenuOpen(false);
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    document.cookie = `freebie_language=${next}; path=/; max-age=31536000; samesite=lax`;
    window.dispatchEvent(new Event("freebie-cart-change"));
  };

  const openCart = () => {
    if (cartCount === 0) {
      router.push("/cart");
      return;
    }
    setOrderDockVisible(true);
    setCartOpenRequest((request) => request + 1);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "rounded-b-2xl bg-white/90 shadow-sm backdrop-blur-md dark:bg-[#1f1c15]/95"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex min-h-12 items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr]">
            <Link
              href="/"
              title={isArabic ? "الرئيسية" : "Freebie home"}
              className="flex min-w-0 items-center gap-2 rounded-full transition hover:opacity-80"
            >
              <img
                src="/logo.png"
                alt="Freebie Gifts"
                width={40}
                height={40}
                className="size-10 shrink-0 object-contain"
              />
              <span className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                Freebie<span className="text-amber-400">.</span>
              </span>
            </Link>

            <nav
              aria-label={isArabic ? "التنقل الرئيسي" : "Main navigation"}
              className="hidden justify-center lg:flex"
            >
              <ul className="flex items-center gap-1">
                {[
                  ["/", isArabic ? "الرئيسية" : "Home"],
                  ["/about-us", isArabic ? "من نحن" : "About"],
                  ["/product/search", isArabic ? "المنتجات" : "Products"],
                  ["/contact-us", isArabic ? "تواصل معنا" : "Contact Us"],
                ].map(([href, title]) => (
                  <li key={href}>
                    <HeaderNavItem
                      href={href}
                      title={title}
                      scrolled={scrolled}
                    />
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center justify-self-end gap-1.5 sm:gap-2">
              {/* WhatsApp */}
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_PHONE_NUMBER}?text=Hello%20Freebie`}
                rel="noreferrer"
                target="_blank"
                id="whatsapp-btn"
                aria-label={
                  isArabic
                    ? "تواصل معنا عبر واتساب"
                    : "Chat with us on WhatsApp"
                }
                className="text-white size-9 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:bg-[#1faf57] inline-flex"
              >
                <img
                  src="/wa.svg"
                  alt="WA"
                  width={21}
                  height={21}
                  className="pointer-events-none brightness-0 invert"
                />
              </a>

              {/* Language — visible on ALL screens (incl. large) */}
              <div className="relative hidden md:block">
                <button
                  type="button"
                  onClick={() => setLanguageMenuOpen((open) => !open)}
                  aria-label={
                    language === "ar" ? "اختيار اللغة" : "Choose language"
                  }
                  aria-expanded={languageMenuOpen}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-[#fffaf0] px-3 py-2 text-xs font-bold text-slate-800"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="size-4 fill-none stroke-current"
                    strokeWidth="1.8"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
                  </svg>
                </button>

                {languageMenuOpen && (
                  <div
                    role="menu"
                    aria-label={language === "ar" ? "اللغة" : "Language"}
                    className="absolute end-0 top-full z-50 mt-2 min-w-36 overflow-hidden rounded-xl border border-amber-200 bg-white p-1 shadow-lg"
                  >
                    <button
                      type="button"
                      role="menuitemradio"
                      aria-checked={language === "en"}
                      onClick={() => changeLanguage("en")}
                      className="block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-800 hover:bg-amber-50"
                    >
                      English
                    </button>
                    <button
                      type="button"
                      role="menuitemradio"
                      aria-checked={language === "ar"}
                      onClick={() => changeLanguage("ar")}
                      className="block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-800 hover:bg-amber-50"
                    >
                      العربية
                    </button>
                  </div>
                )}
              </div>

              {/* Cart */}
              <button
                type="button"
                onClick={openCart}
                aria-label={
                  isArabic
                    ? `سلة التسوق، ${cartCount} منتجات`
                    : `Shopping cart, ${cartCount} items`
                }
                className="relative hidden size-10 items-center justify-center rounded-full hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 dark:hover:bg-white/10 sm:inline-flex"
              >
                <img
                  src="/cart.svg"
                  alt=""
                  width={21}
                  height={21}
                  className={isDark ? "brightness-0 invert" : "brightness-0"}
                />
                {cartCount > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-0.5 -top-0.5 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold leading-none text-white"
                  >
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </button>

              {/* Menu — mobile/tablet ONLY (hidden on lg+) */}
              <button
                type="button"
                aria-label={isArabic ? "افتح القائمة" : "Open menu"}
                title={isArabic ? "القائمة" : "Open menu"}
                onClick={() => setMenuClicked(true)}
                className="inline-flex size-10 items-center justify-center rounded-full hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 dark:hover:bg-white/10 lg:hidden"
              >
                <img
                  src="/menu.svg"
                  alt=""
                  width={24}
                  height={24}
                  className={isDark ? "brightness-0 invert" : "brightness-0"}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {menuClicked && (
        <SideMenu
          language={language}
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onChangeLanguage={changeLanguage}
          onClick={() => setMenuClicked(false)}
        />
      )}

      {pathname !== "/cart" && orderDockVisible && (
        <OrderDock
          openRequest={cartOpenRequest}
          onClose={() => setOrderDockVisible(false)}
        />
      )}
    </>
  );
}

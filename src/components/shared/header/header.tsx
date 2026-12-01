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
                href="https://wa.me/?text=Hello%20Freebie"
                target="_blank"
                rel="noreferrer"
                aria-label={
                  isArabic
                    ? "تواصل معنا عبر واتساب"
                    : "Chat with us on WhatsApp"
                }
                className="hidden size-9 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:bg-[#1faf57] sm:inline-flex"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-5 fill-current"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.47 0 .1 5.37.1 11.97c0 2.11.55 4.17 1.59 5.99L0 24l6.2-1.63a11.95 11.95 0 0 0 5.87 1.49h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.21-3.53-8.41ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.68.97.98-3.59-.23-.37a9.91 9.91 0 0 1-1.52-5.25c0-5.45 4.44-9.89 9.9-9.89a9.83 9.83 0 0 1 7.01 2.91 9.83 9.83 0 0 1 2.9 7.01c0 5.46-4.44 9.9-9.95 9.9Zm5.43-7.41c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.68-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.14 4.55.72.31 1.28.5 1.72.64.72.23 1.37.2 1.89.12.58-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z" />
                </svg>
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

"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import HeaderNavItem from "./header-nav-item";
import SideMenu from "./side-menu";
import HeaderButtons from "./header-buttons";
import { usePathname } from "next/navigation";
import LogoutAlert from "../alerts/logout-alert";
import { Info } from "../../../types/info";
import OrderDock from "./order-dock";

export default function Header({
  isAuthenticated,
}: {
  isAuthenticated: boolean;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuClicked, setMenuClicked] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [language, setLanguage] = useState("en");
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const dark = document.cookie.includes("freebie_theme=dark");
    const lang = document.cookie.includes("freebie_language=ar") ? "ar" : "en";
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    requestAnimationFrame(() => {
      setIsDark(dark);
      setLanguage(lang);
    });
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

  const handleMenuClick = () => {
    setMenuClicked(!menuClicked);
  };

  const handleLogout = () => {
    setShowLogoutDialog(true);
  };

  const confirmLogout = async () => {
    setIsLoggingOut(true);
    setShowLogoutDialog(false);

    try {
      const response = await fetch("/api/auth/logout", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      const data: Info = await response.json();

      if (!data.isSuccess) {
        throw new Error(
          data.message || "Something went wrong. Please try again.",
        );
      }

      // Redirect to home on success
      window.location.href = pathname;
      // router.refresh();

      // router.push("/");
    } catch (err: unknown) {
      console.error("Logout failed:", err instanceof Error ? err.message : "Unknown logout error");
      // Reopen dialog with error state if needed
      setShowLogoutDialog(true);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const cancelLogout = () => {
    setShowLogoutDialog(false);
    setIsLoggingOut(false);
  };

  return (
    <>
      {/* Global Loading Overlay */}
      {isLoggingOut && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 border-4 border-gray-200 rounded-full" />
              <div className="absolute top-0 left-0 w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
            <p className="text-slate-600 font-medium">Logging out...</p>
          </div>
        </div>
      )}

      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/50 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.1)] rounded-b-2xl"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto pt-2.5 pl-5 pr-5 pb-2.5">
          <div className="flex items-center justify-between gap-x-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:justify-stretch lg:rounded-br-[1.375rem] lg:rounded-bl-[1.375rem]">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link
                href="/"
                title="Home"
                className="flex size-12 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Profile-round-KPi2mzDDmStjKjOjwbiTLuoOBBjqXg.png"
                  alt="Freebie bee and gift logo"
                  className="h-auto w-auto max-h-10 max-w-10 object-contain"
                />
              </Link>
            </div>

            {/* Navigation - Centered */}
            <nav className="hidden lg:flex items-center justify-center flex-1">
              <ul className="flex items-center gap-1">
                <li>
                  <HeaderNavItem href="/" title={language === "ar" ? "الرئيسية" : "Home"} scrolled={scrolled} />
                </li>
                <li>
                  <HeaderNavItem
                    href="/about-us"
                    title={language === "ar" ? "من نحن" : "About"}
                    scrolled={scrolled}
                  />
                </li>
                <li>
                  <HeaderNavItem
                    href="/product/search"
                    title={language === "ar" ? "المنتجات" : "Products"}
                    scrolled={scrolled}
                  />
                </li>
                <li>
                  <HeaderNavItem
                    href="/contact-us"
                    title={language === "ar" ? "تواصل معنا" : "Contact Us"}
                    scrolled={scrolled}
                  />
                </li>
              </ul>
            </nav>

            {/* Right Section */}
            <div className="flex items-center gap-x-10 justify-self-end">
              <span className="hidden lg:block h-4 w-[1px] bg-neutral-300"></span>

              <div className="flex items-center gap-2 lg:gap-x-2">
                <a href="https://wa.me/?text=Hello%20Freebie" target="_blank" rel="noreferrer" aria-label={language === "ar" ? "تحدث معنا على واتساب" : "Chat with us on WhatsApp"} title="WhatsApp" className="inline-flex size-9 items-center justify-center rounded-full bg-[#f8c928] text-[10px] font-extrabold text-slate-900 hover:bg-[#eeb51b]">WA</a>
                <button type="button" onClick={toggleTheme} aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"} className="rounded-full border border-amber-200 bg-[#fffaf0] px-3 py-2 text-xs font-bold text-slate-800 hover:bg-amber-100">{language === "ar" ? (isDark ? "الوضع الفاتح" : "الوضع الداكن") : isDark ? "Light" : "Dark"}</button>
                <button type="button" onClick={toggleLanguage} aria-label={language === "ar" ? "Switch language to English" : "تغيير اللغة إلى العربية"} className="rounded-full border border-amber-200 bg-[#fffaf0] px-3 py-2 text-xs font-bold text-slate-800 hover:bg-amber-100">{language === "ar" ? "EN" : "عربي"}</button>
                {isAuthenticated ? (
                  <>
                    {/* Cart Button */}
                    <Link
                      href="/cart"
                      className="relative p-2 rounded-full hover:bg-slate-100 transition-all duration-200 group"
                      aria-label="Shopping cart"
                    >
                      <img
                        src="/cart.svg"
                        alt="Cart"
                        width={20}
                        height={20}
                        className="opacity-70 group-hover:opacity-100 transition-opacity"
                        style={{
                          filter:
                            "invert(36%) sepia(3%) saturate(12%) hue-rotate(321deg) brightness(89%) contrast(98%)",
                        }}
                      />
                      <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                        0
                      </span>
                    </Link>
                    {/* Order button*/}
                    <Link
                      className="p-2 rounded-full hover:bg-slate-100 transition-all duration-200 group"
                      aria-label="Orders"
                      href="/order"
                    >
                      <img
                        src="/gift.svg"
                        alt="Orders"
                        width={20}
                        height={20}
                        className="opacity-70 group-hover:opacity-100 transition-opacity"
                        style={{
                          filter:
                            "invert(36%) sepia(3%) saturate(12%) hue-rotate(321deg) brightness(89%) contrast(98%)",
                        }}
                      />
                    </Link>
                    {/* Logout Button */}
                    <button
                      className="p-2 rounded-full hover:bg-slate-100 transition-all duration-200 group"
                      aria-label="Logout"
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                    >
                      <img
                        src="/logout.svg"
                        alt="Logout"
                        width={20}
                        height={20}
                        className={`opacity-70 group-hover:opacity-100 transition-opacity ${
                          isLoggingOut ? "opacity-40 pointer-events-none" : ""
                        }`}
                        style={{
                          filter:
                            "invert(36%) sepia(3%) saturate(12%) hue-rotate(321deg) brightness(89%) contrast(98%)",
                        }}
                      />
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/cart" aria-label={language === "ar" ? "سلة التسوق" : "Shopping cart"} className="hidden rounded-full p-2 hover:bg-amber-100 lg:inline-flex">
                      <img src="/cart.svg" alt="" width={20} height={20} />
                    </Link>
                    <HeaderButtons scrolled={scrolled} language={language} />
                  </>
                )}

                {/* Mobile Menu Button */}
                <button
                  type="button"
                  aria-label="Open menu"
                  className="lg:hidden p-2 rounded-full hover:bg-slate-100 transition-all duration-200"
                  title="Open menu"
                  onClick={handleMenuClick}
                >
                  <img
                    src="/menu.svg"
                    alt="Menu"
                    width={24}
                    height={24}
                    className="transition-opacity"
                    style={{
                      filter: scrolled
                        ? "invert(72%) sepia(34%) saturate(907%) hue-rotate(354deg) brightness(98%) contrast(100%)"
                        : "invert(0%) sepia(0%) saturate(7%) hue-rotate(194deg) brightness(101%) contrast(103%)",
                    }}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Logout Confirmation Dialog */}
      {showLogoutDialog && !isLoggingOut && (
        <LogoutAlert
          cancelLogout={cancelLogout}
          confirmLogout={confirmLogout}
          isLoading={isLoggingOut}
        />
      )}

      {/* Sidebar - Rendered outside header */}
      {menuClicked && (
        <SideMenu
          language={language}
          onClick={() => {
            setMenuClicked(false);
          }}
        />
      )}
      {pathname !== "/cart" && <OrderDock />}
    </>
  );
}

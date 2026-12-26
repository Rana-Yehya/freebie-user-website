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

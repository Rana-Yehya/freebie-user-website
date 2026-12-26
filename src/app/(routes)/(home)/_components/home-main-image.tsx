"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import HomeSubtitle from "./home-subtitle";

export default function HomeMainImage() {
  const [isArabic, setIsArabic] = useState(false);

  useEffect(() => {
    const syncLanguage = () =>
      setIsArabic(document.cookie.includes("freebie_language=ar"));
    syncLanguage();
    window.addEventListener("freebie-cart-change", syncLanguage);
    return () =>
      window.removeEventListener("freebie-cart-change", syncLanguage);
  }, []);

  return (
    <section className="page-enter overflow-hidden bg-[#fffaf0]">
      <div className="mx-auto grid max-w-7xl items-center px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:px-10 lg:py-16">
        <div
          className="order-2 text-center lg:order-1 lg:text-left"
          dir={isArabic ? "rtl" : "ltr"}
        >
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-amber-800">
            {isArabic ? "هدايا صغيرة، فرح كبير" : "Little gifts, lasting joy"}
          </p>
          <h1 className="text-3xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            {isArabic ? "اجعل كل لحظة" : "Make every moment"}
            <br />
            <span className="text-amber-600">
              {isArabic ? "أجمل بقليل." : "a little brighter."}
            </span>
          </h1>
          <div className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            <HomeSubtitle />
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link
              href="/product/search"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-amber-400 px-7 font-bold text-slate-950 transition hover:bg-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2"
            >
              {isArabic ? "تسوقوا المجموعة" : "Shop the collection"}
            </Link>
            <Link
              href="/about-us"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 bg-white/70 px-7 font-semibold text-slate-800 transition hover:border-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2"
            >
              {isArabic ? "تعرفوا علينا" : "Our story"}
            </Link>
          </div>
          <p className="mt-5 text-sm text-slate-500">
            {isArabic
              ? "هدايا مدروسة لكل لحظة تستحق الاحتفال"
              : "Thoughtful finds for the moments worth celebrating"}
          </p>
        </div>
        <div className="relative order-1 mx-auto w-full max-w-xl lg:order-2">
          <div
            className="absolute -inset-4 rounded-[2.5rem] bg-amber-200/50 blur-2xl"
            aria-hidden="true"
          />
          <img
            src="/assets/freebie-gifting-hero.webp"
            alt={
              isArabic
                ? "تشكيلة من الهدايا المميزة"
                : "A curated collection of thoughtful gifts"
            }
            width={1200}
            height={800}
            className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl shadow-amber-950/10"
          />
          <span className="absolute -bottom-4 left-4 rounded-full border border-amber-100 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-md sm:left-8">
            {isArabic
              ? "اختيرت بعناية، وقدمت بمحبة"
              : "Chosen with care, given with love"}
          </span>
        </div>
      </div>
    </section>
  );
}

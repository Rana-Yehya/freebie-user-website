"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const featuredItems = [
  {
    image: "/coloring-books.png",
    categoryId: "coloring-books",
    title: "Coloring books",
    arabicTitle: "كتب التلوين",
    description:
      "A screen-free little escape filled with cheerful pages, creative prompts and room for every color.",
    arabicDescription:
      "لحظات إبداع ممتعة بعيداً عن الشاشات، مع صفحات مرحة ومساحة واسعة لكل الألوان.",
    label: "For little artists",
    arabicLabel: "للفنانين الصغار",
  },
  {
    image: "/girls-accessories.png",
    categoryId: "accessories",
    title: "Girls’ accessories",
    arabicTitle: "إكسسوارات للفتيات",
    description:
      "Sweet finishing touches—from soft scrunchies to playful clips—for everyday outfits and special days.",
    arabicDescription:
      "لمسات جميلة من ربطات الشعر الناعمة إلى المشابك المرحة، لكل يوم ومناسبة.",
    label: "Made for little moments",
    arabicLabel: "لتفاصيل كل يوم",
  },
];

export default function HomeProducts() {
  const [isArabic, setIsArabic] = useState(false);
  useEffect(() => {
    const syncLanguage = () =>
      setIsArabic(document.cookie.includes("freebie_language=ar"));
    const frame = requestAnimationFrame(syncLanguage);
    window.addEventListener("freebie-cart-change", syncLanguage);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("freebie-cart-change", syncLanguage);
    };
  }, []);

  return (
    <section
      className="page-enter border-t border-amber-100 bg-white py-16 sm:py-20"
      aria-labelledby="featured-gifts-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10 text-center sm:mb-12">
          <span className="mb-4 inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-900">
            {isArabic ? "اكتشفوا الجديد" : "A little something new"}
          </span>
          <h2
            id="featured-gifts-title"
            className="mb-3 text-2xl font-bold text-slate-900 sm:text-4xl"
          >
            {isArabic
              ? "إبداع وإكسسوارات لطيفة"
              : "Creative fun & sweet accessories"}
          </h2>
          <p className="mx-auto max-w-2xl text-slate-600">
            {isArabic
              ? "تعرّفوا على اختياراتنا من كتب التلوين والإكسسوارات المصممة لإضافة البهجة إلى يومكم."
              : "Meet our colorful picks: joyful coloring books and thoughtful accessories to brighten their day."}
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {featuredItems.map((item) => (
            <Link
              key={item.image}
              href={`/product/search?categoryId=${item.categoryId}`}
              className="group block overflow-hidden rounded-[1.75rem] border border-amber-100 bg-[#fffaf0] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2 motion-reduce:transition-none"
              dir={isArabic ? "rtl" : "ltr"}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-amber-50">
                <img
                  src={item.image}
                  alt={isArabic ? item.arabicTitle : item.title}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover fill transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                />
                <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-slate-800 shadow-sm">
                  {isArabic ? item.arabicLabel : item.label}
                </span>
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="text-xl font-bold text-slate-900">
                  {isArabic ? item.arabicTitle : item.title}
                </h3>
                <p className="mt-2 max-w-xl leading-7 text-slate-600">
                  {isArabic ? item.arabicDescription : item.description}
                </p>
                <span className="mt-5 inline-flex font-semibold text-amber-800 underline decoration-amber-300 underline-offset-4 transition group-hover:text-amber-950">
                  {isArabic ? "استكشفوا المجموعة" : "Explore the collection"}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

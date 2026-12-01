"use client";

import Image from "next/image";
import Link from "next/link";
import { catalogCategories, catalogProducts } from "@/lib/catalog";
import { useEffect, useState } from "react";

export default function CategoryDisplay() {
  const [isArabic, setIsArabic] = useState(false);

  useEffect(() => {
    const syncLanguage = () =>
      setIsArabic(document.cookie.includes("freebie_language=ar"));
    syncLanguage();
    window.addEventListener("freebie-cart-change", syncLanguage);
    return () =>
      window.removeEventListener("freebie-cart-change", syncLanguage);
  }, []);

  const descriptions: Record<string, string> = isArabic
    ? {
        "coloring-books": "أنشطة وقصص تلوين لعقول صغيرة فضولية.",
        accessories: "مجموعة مختارة من الإكسسوارات الجميلة لكل يوم.",
        photos: "حوّل لحظاتك المفضلة إلى كتب ذكريات ومغناطيس صور.",
      }
    : {
        "coloring-books": "Coloring sets and stories for curious little minds.",
        accessories:
          "A charming edit of necklaces, sets, rings, bracelets, and earrings.",
        photos: "Turn favorite moments into memory books and photo magnets.",
      };

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="page-enter mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <header className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[.18em] text-amber-700">
          {isArabic ? "اكتشف شيئًا مميزًا" : "Find a little something"}
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-4xl">
          {isArabic ? "تسوّق حسب المجموعة" : "Shop by collection"}
        </h1>
        <p className="mt-2 text-slate-600">
          {isArabic
            ? "اكتشف هدايا مميزة وإكسسوارات جميلة اخترناها لتضيف البهجة إلى كل يوم."
            : "Browse creative gifts and charming accessories, curated for everyday smiles."}
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-2">
        {catalogCategories.map((category) => {
          const categoryProducts = catalogProducts.filter(
            (product) => product.category?.id === category.id,
          );
          return (
            <article
              key={category.id}
              className="card-enter relative overflow-hidden rounded-[2rem] border border-amber-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none"
            >
              <Link
                href={`/product/search?categoryId=${category.id}`}
                aria-label={
                  isArabic
                    ? `اكتشف ${category.name?.arName ?? category.name?.defaultName ?? "المجموعة"}`
                    : `Explore ${category.name?.defaultName ?? "product collection"}`
                }
                className="absolute inset-0 z-[1] rounded-[2rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-700"
              />
              <div className="group relative block aspect-[16/9] overflow-hidden bg-amber-50">
                <img
                  src={category.image?.secureUrl ?? "/hero.png"}
                  alt={
                    isArabic
                      ? (category.name?.arName ?? "مجموعة منتجات")
                      : (category.name?.defaultName ?? "Product collection")
                  }
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="pointer-events-none relative z-[2] p-6 sm:p-7">
                <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                  {isArabic
                    ? (category.name?.arName ?? category.name?.defaultName)
                    : category.name?.defaultName}
                </h2>
                <p className="mt-2 leading-7 text-slate-600">
                  {descriptions[category.id ?? ""]}
                </p>
                <p className="mt-3 text-sm font-medium text-slate-500">
                  {categoryProducts.length}{" "}
                  {isArabic
                    ? "منتجات"
                    : categoryProducts.length === 1
                      ? "item"
                      : "items"}
                </p>
                {!!category.subcategories?.length && (
                  <nav
                    aria-label={
                      isArabic
                        ? `أقسام ${category.name?.arName ?? category.name?.defaultName}`
                        : `${category.name?.defaultName} subsections`
                    }
                    className="pointer-events-auto relative z-[3] mt-4 flex flex-wrap gap-2"
                  >
                    {category.subcategories.map((subcategory) => (
                      <Link
                        key={subcategory.id}
                        href={`/product/search?categoryId=${category.id}&subcategoryId=${subcategory.id}`}
                        className="rounded-full border border-amber-200 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                      >
                        {isArabic
                          ? (subcategory.name?.arName ??
                            subcategory.name?.defaultName)
                          : subcategory.name?.defaultName}
                      </Link>
                    ))}
                  </nav>
                )}
                <Link
                  href={`/product/search?categoryId=${category.id}`}
                  className="pointer-events-auto relative z-[3] mt-5 inline-flex rounded-full bg-amber-300 px-5 py-3 font-bold text-slate-900 transition hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                >
                  {isArabic ? "اكتشف المجموعة" : "Explore collection"}
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}

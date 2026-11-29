"use client";

import { useState, useEffect } from "react";
import { CategoryItem } from "../../../../types/category";
import Link from "next/link";
export default function CategoryDisplay() {
  // THE SMART COLLAGE ALGORITHM
  // Maps the exact number of subcategories to a perfectly justified, asymmetric grid layout.
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [isArabic, setIsArabic] = useState(false);

  const handleSearch = async () => {
    try {
      const response = await fetch("/api/category");
      const data = await response.json();
      setCategories(data?.isSuccess ? data.data ?? [] : []);
    } catch {
      setCategories([]);
    }
  };

  useEffect(() => {
    const syncLanguage = () => setIsArabic(document.cookie.includes("freebie_language=ar"));
    const frame = requestAnimationFrame(() => {
      syncLanguage();
      void handleSearch();
    });
    window.addEventListener("freebie-cart-change", syncLanguage);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("freebie-cart-change", syncLanguage);
    };
  }, []);
  const getCollagePattern = (totalCount: number) => {
    // Base patterns to mix and match
    const full = ["md:col-span-12"]; // 1 item
    const halfs = ["md:col-span-7", "md:col-span-5"]; // 2 items
    const butterflyTop = ["md:col-span-4", "md:col-span-3", "md:col-span-5"]; // 3 items
    const checker = [
      "md:col-span-7",
      "md:col-span-5",
      "md:col-span-5",
      "md:col-span-7",
    ]; // 4 items
    const butterflyTopPlusHalfs = [
      ...butterflyTop,
      "md:col-span-6",
      "md:col-span-6",
    ]; // 5 items
    const fullButterfly = [
      ...butterflyTop,
      "md:col-span-6",
      "md:col-span-3",
      "md:col-span-3",
    ]; // 6 items

    switch (totalCount) {
      case 1:
        return full;
      case 2:
        return halfs;
      case 3:
        return butterflyTop;
      case 4:
        return checker;
      case 5:
        return butterflyTopPlusHalfs;
      case 6:
        return fullButterfly;
      case 7:
        return [...fullButterfly, ...full]; // 6 + 1
      case 8:
        return [...fullButterfly, ...halfs]; // 6 + 2
      case 9:
        return [...fullButterfly, ...butterflyTop]; // 6 + 3
      case 10:
        return [...fullButterfly, ...checker]; // 6 + 4
      case 11:
        return [...fullButterfly, ...butterflyTopPlusHalfs]; // 6 + 5
      case 12:
        return [...fullButterfly, ...fullButterfly]; // 6 + 6 (Double Butterfly)
      default:
        return full;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex gap-2 border-b border-slate-300 pb-4">
        <h1 className="text-2xl font-bold text-slate-900 flex-1">{isArabic ? "الأقسام" : "Categories"}</h1>
      </div>
      <div className="max-w-7xl mx-auto p-4 md:p-8 bg-[#fffaf0] min-h-screen space-y-10">
        <section aria-label={isArabic ? "تسوق حسب المجموعة" : "Shop by collection"} className="grid gap-4 sm:grid-cols-2">
          <Link href="/product/search?name=coloring" className="group rounded-[2rem] border border-amber-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <span className="text-xs font-bold uppercase tracking-[.18em] text-amber-700">{isArabic ? "لحظات إبداعية صغيرة" : "Creative little moments"}</span>
            <h2 className="mt-3 text-2xl font-bold text-slate-900">{isArabic ? "كتب تلوين للأطفال" : "Kids’ coloring books"}</h2>
            <p className="mt-2 text-slate-600">{isArabic ? "لوّن وتخيّل واصنع شيئاً رائعاً." : "Color, imagine, and make something wonderful."}</p>
            <span className="mt-5 inline-flex rounded-full bg-[#f8c928] px-5 py-2 font-semibold text-slate-900">{isArabic ? "تصفّح الكتب" : "Browse books"}</span>
          </Link>
          <Link href="/product/search?name=accessories" className="group rounded-[2rem] border border-amber-200 bg-[#fff1c7] p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <span className="text-xs font-bold uppercase tracking-[.18em] text-amber-800">{isArabic ? "لمسة من البريق" : "A little sparkle"}</span>
            <h2 className="mt-3 text-2xl font-bold text-slate-900">{isArabic ? "إكسسوارات للفتيات" : "Accessories for girls"}</h2>
            <p className="mt-2 text-slate-700">{isArabic ? "تفاصيل جميلة لمغامرات كل يوم." : "Sweet finishing touches for everyday adventures."}</p>
            <span className="mt-5 inline-flex rounded-full bg-[#f8c928] px-5 py-2 font-semibold text-slate-900">{isArabic ? "تصفّحي الإكسسوارات" : "Browse accessories"}</span>
          </Link>
        </section>
        {categories.map((category) => {
          const subCount = category?.subcategories?.length ?? 0;
          const patternMap = getCollagePattern(subCount);

          return (
            <div
              key={category.id}
              className="w-full bg-gray-200 border border-gray-200 grid grid-cols-1 lg:grid-cols-12 gap-[2px] shadow-sm hover:shadow-lg transition-shadow duration-500"
            >
              {/* === LEFT SIDE: MAIN CATEGORY ANCHOR === */}
              <div className="bg-white lg:col-span-4 xl:col-span-3 flex flex-col h-full min-h-[300px]">
                <div className="p-8 border-b border-gray-200 flex items-center justify-between z-10 bg-white">
                  <h2 className="text-6xl font-black text-black tracking-tighter">
                    {category.name?.defaultName}
                  </h2>
                  {/* <div className="text-right">
                    <span className="block text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400">
                      Count
                    </span>
                    <span className="block text-xs font-bold text-black mt-1">
                      {subCount}
                    </span>
                  </div> */}
                </div>

                <Link
                  href={`/product/search?categoryId=${category.id}`}
                  prefetch={true}
                  className="flex-1 p-8 cursor-pointer flex items-center justify-center bg-gray-50/30 group cursor-default relative overflow-hidden"
                >
                  <img
                    src={category.image?.secureUrl}
                    alt={category.name?.defaultName}
                    className="w-full max-w-[200px] object-contain drop-shadow-xl transition-transform duration-700 group-hover:scale-105 relative z-10"
                  />
                </Link>
              </div>

              {/* === RIGHT SIDE: THE DYNAMIC COLLAGE === */}
              <div className="bg-white lg:col-span-8 xl:col-span-9 grid grid-cols-1 md:grid-cols-12 gap-[2px] bg-gray-200 p-[2px]">
                {(category.subcategories ?? []).map((sub, index) => {
                  // Grab the specific class from our pattern map based on the item's index
                  const spanClass = patternMap[index];

                  return (
                    <Link
                      key={sub.id}
                      prefetch={true}
                      href={`/product/search?subcategoryId=${sub.id}`}
                      className={`group relative flex flex-col items-center justify-center cursor-pointer min-h-[220px] overflow-hidden col-span-1 ${spanClass}`}
                    >
                      {/* Background Image */}
                      <img
                        src={sub.image?.secureUrl}
                        alt={sub.name?.defaultName}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

                      {/* Hover Title */}
                      <div className="relative z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 text-center">
                        <h3 className="text-sm font-bold text-white uppercase tracking-[0.2em]">
                          {sub.name?.defaultName}
                        </h3>
                        <span className="text-[10px] text-gray-300 uppercase tracking-widest mt-1 block">
                          View Details
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

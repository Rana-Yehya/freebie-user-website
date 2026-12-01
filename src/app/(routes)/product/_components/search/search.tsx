"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/shared/card/product-card";
import { catalogCategories, findCatalogProducts } from "@/lib/catalog";

export default function ProductFilter() {
  const searchParams = useSearchParams();
  const [isArabic, setIsArabic] = useState(false);

  useEffect(() => {
    const syncLanguage = () => setIsArabic(document.cookie.includes("freebie_language=ar"));
    syncLanguage();
    window.addEventListener("freebie-cart-change", syncLanguage);
    return () => window.removeEventListener("freebie-cart-change", syncLanguage);
  }, []);
  const initialSubcategory = searchParams.get("subcategoryId") ?? "";
  const [search, setSearch] = useState(searchParams.get("name") ?? "");
  const [category, setCategory] = useState(searchParams.get("categoryId") ?? catalogCategories.find((item) => item.subcategories?.some((sub) => sub.id === initialSubcategory))?.id ?? "");
  const [subcategory, setSubcategory] = useState(initialSubcategory);
  const activeCategory = catalogCategories.find((item) => item.id === category);
  const products = findCatalogProducts({ name: search, categoryIds: category ? [category] : undefined, subcategoryIds: subcategory ? [subcategory] : undefined });

  return (
    <main dir={isArabic ? "rtl" : "ltr"} className="page-enter mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[.18em] text-amber-700">{isArabic ? "اختيارات فريبي المميزة" : "Freebie little finds"}</p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-4xl">{isArabic ? "تسوّق المجموعة" : "Shop the collection"}</h1>
          <p className="mt-2 text-slate-600">{isArabic ? "أنشطة ملوّنة وإكسسوارات مميزة، كلها في مكان واحد." : "Colorful activities and thoughtful accessories, all in one happy place."}</p>
        </div>
        <label className="w-full sm:max-w-sm">
          <span className="sr-only">{isArabic ? "ابحث عن المنتجات" : "Search products"}</span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={isArabic ? "ابحث عن كتب التلوين والإكسسوارات…" : "Search coloring books, accessories…"} className="w-full rounded-full border border-amber-200 bg-white px-5 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-200" />
        </label>
      </div>
      <div className="mb-7 flex flex-wrap gap-2" aria-label={isArabic ? "تصفية حسب المجموعة" : "Filter by category"}>
        <button type="button" onClick={() => { setCategory(""); setSubcategory(""); }} aria-pressed={!category} className={`rounded-full px-4 py-2 text-sm font-semibold ${!category ? "bg-slate-900 text-white" : "border border-slate-200 bg-white text-slate-700 hover:bg-amber-50"}`}>{isArabic ? "كل المنتجات" : "All products"}</button>
        {catalogCategories.map((item) => <button key={item.id} type="button" onClick={() => { setCategory(item.id ?? ""); setSubcategory(""); }} aria-pressed={category === item.id && !subcategory} className={`rounded-full px-4 py-2 text-sm font-semibold ${category === item.id && !subcategory ? "bg-slate-900 text-white" : "border border-slate-200 bg-white text-slate-700 hover:bg-amber-50"}`}>{isArabic ? item.name?.arName ?? item.name?.defaultName : item.name?.defaultName}</button>)}
      </div>
      {!!activeCategory?.subcategories?.length && <div className="mb-7 flex flex-wrap gap-2" aria-label={isArabic ? "تصفية حسب القسم" : "Filter by subsection"}>
        {activeCategory.subcategories.map((item) => <button key={item.id} type="button" onClick={() => setSubcategory(subcategory === item.id ? "" : item.id ?? "")} aria-pressed={subcategory === item.id} className={`rounded-full px-4 py-2 text-sm font-semibold ${subcategory === item.id ? "bg-amber-400 text-slate-900" : "border border-amber-200 bg-white text-slate-700 hover:bg-amber-50"}`}>{isArabic ? item.name?.arName ?? item.name?.defaultName : item.name?.defaultName}</button>)}
      </div>}
      {products.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product.id} product={product} isArabic={isArabic} />)}</div> : <div className="rounded-3xl border border-amber-100 bg-white px-6 py-14 text-center"><h2 className="text-xl font-bold text-slate-900">{isArabic ? "لم يتم العثور على منتجات" : "No products found"}</h2><p className="mt-2 text-slate-600">{isArabic ? "جرّب بحثًا مختلفًا أو اختر مجموعة أخرى." : "Try a different search or choose another category."}</p><button type="button" onClick={() => { setSearch(""); setCategory(""); setSubcategory(""); }} className="mt-5 rounded-full bg-amber-300 px-5 py-2.5 font-semibold text-slate-900">{isArabic ? "مسح عوامل التصفية" : "Clear filters"}</button></div>}
    </main>
  );
}

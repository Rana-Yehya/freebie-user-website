"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { addClientCartItem } from "@/lib/client-cart";
import type { ProductItem } from "../../../types/product";

export default function ProductCard({
  product,
  isArabic,
}: {
  product: ProductItem;
  isArabic?: boolean;
}) {
  const [added, setAdded] = useState(false);
  const [adding, setAdding] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [storedArabic, setStoredArabic] = useState(false);
  const arabic = isArabic ?? storedArabic;
  const productName = arabic
    ? (product.name?.arName ?? product.name?.defaultName ?? "هدية صغيرة")
    : (product.name?.defaultName ?? "Little surprise");

  useEffect(() => {
    const syncLanguage = () =>
      setStoredArabic(document.cookie.includes("freebie_language=ar"));
    syncLanguage();
    window.addEventListener("freebie-cart-change", syncLanguage);
    return () =>
      window.removeEventListener("freebie-cart-change", syncLanguage);
  }, []);
  const price = product.price ?? 0;
  const imageUrl = product.mainImage?.secureUrl ?? "/hero.png";

  const addToCart = () => {
    if (adding) return;
    setAdding(true);
    addClientCartItem({
      id: product.id ?? productName,
      name: productName,
      price,
      quantity,
      imageUrl,
    });
    setQuantity(1);
    window.setTimeout(() => {
      setAdding(false);
      setAdded(true);
      window.setTimeout(() => setAdded(false), 2200);
    }, 350);
  };

  return (
    <article className="card-enter group relative flex h-full flex-col overflow-hidden rounded-2xl border border-amber-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none">
      <Link
        href={`/product/${product.id}`}
        className="absolute inset-0 z-[1] rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-700"
        aria-label={arabic ? `عرض ${productName}` : `View ${productName}`}
      />
      <div className="relative block aspect-[4/3] overflow-hidden bg-[#fff8e8]">
        <img
          src={imageUrl}
          alt={productName}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {product.tags && (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold capitalize text-amber-900 shadow-sm">
            {arabic
              ? product.tags === "bestseller"
                ? "الأكثر مبيعاً"
                : product.tags === "featured"
                  ? "مميز"
                  : product.tags === "new"
                    ? "جديد"
                    : product.tags
              : product.tags === "bestseller"
                ? "Bestseller"
                : product.tags}
          </span>
        )}
      </div>
      <div className="pointer-events-none relative flex flex-1 flex-col p-5">
        <p className="text-xs font-bold uppercase tracking-[.12em] text-amber-700">
          {arabic
            ? (product.category?.name?.arName ??
              product.category?.name?.defaultName)
            : product.category?.name?.defaultName}
        </p>
        <p className="pointer-events-auto relative z-10 mt-2 text-lg font-bold text-slate-900 after:absolute after:inset-0 after:z-0 hover:text-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600">
          {productName}
        </p>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-slate-600">
          {arabic
            ? (product.description?.arName ?? product.description?.defaultName)
            : product.description?.defaultName}
        </p>
        <div className="pointer-events-auto relative z-10 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-amber-100 pt-4">
          <span className="font-bold text-slate-900">
            {price} {arabic ? "ج.م" : "EGP"}
          </span>
          <div
            className="flex items-center rounded-full border border-amber-200"
            aria-label={
              arabic
                ? `الكمية لـ ${productName}`
                : `Quantity for ${productName}`
            }
          >
            <button
              type="button"
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              aria-label={
                arabic
                  ? `تقليل كمية ${productName}`
                  : `Decrease ${productName} quantity`
              }
              className="size-9 rounded-full font-bold hover:bg-amber-50"
            >
              −
            </button>
            <span
              className="min-w-7 text-center text-sm font-semibold"
              aria-live="polite"
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((current) => current + 1)}
              aria-label={
                arabic
                  ? `زيادة كمية ${productName}`
                  : `Increase ${productName} quantity`
              }
              className="size-9 rounded-full font-bold hover:bg-amber-50"
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={addToCart}
            disabled={adding}
            aria-live="polite"
            className="relative z-10 rounded-full bg-amber-300 px-4 py-2.5 text-sm font-bold text-slate-900 transition hover:bg-amber-400 disabled:cursor-wait disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2"
          >
            {adding
              ? arabic
                ? "جارٍ الإضافة…"
                : "Adding…"
              : added
                ? arabic
                  ? "تمت الإضافة"
                  : "Added"
                : arabic
                  ? "أضف إلى السلة"
                  : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { addClientCartItem } from "@/lib/client-cart";
import type { ProductItem } from "../../../types/product";

export default function ProductCard({ product }: { product: ProductItem }) {
  const [added, setAdded] = useState(false);
  const productName = product.name?.defaultName ?? "Little surprise";
  const price = product.price ?? 0;
  const imageUrl = product.mainImage?.secureUrl ?? "/hero.png";

  const addToCart = () => {
    addClientCartItem({ id: product.id ?? productName, name: productName, price, quantity: 1 });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-amber-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/product/${product.id}`} className="relative block aspect-[4/3] overflow-hidden bg-[#fff8e8]" aria-label={`View ${productName}`}>
        <Image src={imageUrl} alt={productName} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
        {product.tags && <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold capitalize text-amber-900 shadow-sm">{product.tags === "bestseller" ? "Bestseller" : product.tags}</span>}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-bold uppercase tracking-[.12em] text-amber-700">{product.category?.name?.defaultName}</p>
        <Link href={`/product/${product.id}`} className="mt-2 text-lg font-bold text-slate-900 hover:text-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600">{productName}</Link>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-slate-600">{product.description?.defaultName}</p>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-amber-100 pt-4">
          <span className="font-bold text-slate-900">{price} EGP</span>
          <button type="button" onClick={addToCart} aria-live="polite" className="rounded-full bg-amber-300 px-4 py-2.5 text-sm font-bold text-slate-900 transition hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2">{added ? "Added" : "Add to cart"}</button>
        </div>
      </div>
    </article>
  );
}

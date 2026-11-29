"use client";

import Image from "next/image";
import Link from "next/link";
import { catalogCategories, catalogProducts } from "@/lib/catalog";

export default function CategoryDisplay() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[.18em] text-amber-700">Find a little something</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">Shop by collection</h1>
        <p className="mt-2 text-slate-600">Browse creative gifts and charming accessories, curated for everyday smiles.</p>
      </header>
      <div className="grid gap-6 md:grid-cols-2">
        {catalogCategories.map((category) => {
          const categoryProducts = catalogProducts.filter((product) => product.category?.id === category.id);
          return (
            <article key={category.id} className="overflow-hidden rounded-[2rem] border border-amber-100 bg-white shadow-sm">
              <Link href={`/product/search?categoryId=${category.id}`} className="group relative block aspect-[16/9] overflow-hidden bg-amber-50">
                <Image src={category.image?.secureUrl ?? "/hero.png"} alt={category.name?.defaultName ?? "Product collection"} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
              </Link>
              <div className="p-6 sm:p-7">
                <h2 className="text-2xl font-bold text-slate-900">{category.name?.defaultName}</h2>
                <p className="mt-2 leading-7 text-slate-600">{category.id === "coloring-books" ? "Screen-free creative activities filled with playful pages and room for every color." : "Sweet finishing touches—from soft scrunchies to playful clips—for every little adventure."}</p>
                <p className="mt-3 text-sm font-medium text-slate-500">{categoryProducts.length} {categoryProducts.length === 1 ? "item" : "items"}</p>
                <Link href={`/product/search?categoryId=${category.id}`} className="mt-5 inline-flex rounded-full bg-amber-300 px-5 py-3 font-bold text-slate-900 transition hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700">Explore collection</Link>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}

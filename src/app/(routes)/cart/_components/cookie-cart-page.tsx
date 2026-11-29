"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Item = { id: string; name: string; price: number; quantity: number };
const COOKIE = "freebie_order";

function writeItems(items: Item[]) {
  document.cookie = `${COOKIE}=${encodeURIComponent(JSON.stringify(items))}; path=/; max-age=2592000; samesite=lax`;
}

function readItems(): Item[] {
  const value = document.cookie.split("; ").find((entry) => entry.startsWith(`${COOKIE}=`))?.split("=").slice(1).join("=");
  if (!value) return [];
  try { return JSON.parse(decodeURIComponent(value)) as Item[]; } catch { return []; }
}

export default function CookieCartPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [isArabic, setIsArabic] = useState(false);
  useEffect(() => {
    const arabic = document.cookie.includes("freebie_language=ar");
    const savedItems = readItems();
    requestAnimationFrame(() => {
      setIsArabic(arabic);
      setItems(savedItems);
    });
  }, []);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);
  const save = (next: Item[]) => {
    setItems(next);
    writeItems(next);
    window.dispatchEvent(new Event("freebie-cart-change"));
  };
  const message = `${isArabic ? "مرحباً، أود طلب:" : "Hello, I would like to order:"}\n${items.map((item) => `${item.name} × ${item.quantity} — ${item.price * item.quantity} EGP`).join("\n")}\n${isArabic ? "الإجمالي" : "Total"}: ${total} EGP`;

  return <section className="min-h-[55vh] bg-[#fffaf0] px-4 py-16 sm:py-20">
    <div className="mx-auto max-w-4xl rounded-[2rem] border border-amber-200 bg-white p-6 shadow-sm sm:p-10">
      <p className="text-sm font-bold uppercase tracking-[.18em] text-amber-700">{isArabic ? "طلبك" : "Your order"}</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">{isArabic ? "سلة التسوق" : "Shopping cart"}</h1>
      {items.length === 0 ? <div className="py-12 text-center"><p className="text-slate-600">{isArabic ? "سلتك فارغة حالياً." : "Your basket is empty for now."}</p><Link href="/product/search" className="mt-5 inline-flex rounded-full bg-[#f8c928] px-6 py-3 font-bold text-slate-900">{isArabic ? "اكتشف المنتجات" : "Explore products"}</Link></div> : <>
        <ul className="mt-8 divide-y divide-amber-100">
          {items.map((item) => <li key={item.id} className="flex flex-wrap items-center gap-3 py-5">
            <span className="min-w-0 flex-1 font-semibold text-slate-900">{item.name}</span><span className="text-sm text-slate-600">{item.price} EGP</span>
            <div className="flex items-center gap-3 rounded-full bg-amber-50 px-2 py-1"><button aria-label={isArabic ? "تقليل الكمية" : "Decrease quantity"} className="px-2" onClick={() => save(items.map((entry) => entry.id === item.id ? { ...entry, quantity: Math.max(1, entry.quantity - 1) } : entry))}>−</button><span>{item.quantity}</span><button aria-label={isArabic ? "زيادة الكمية" : "Increase quantity"} className="px-2" onClick={() => save(items.map((entry) => entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry))}>+</button></div>
            <button onClick={() => save(items.filter((entry) => entry.id !== item.id))} className="rounded-full px-3 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-50">{isArabic ? "حذف" : "Remove"}</button>
          </li>)}
        </ul>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-amber-100 pt-6"><p className="text-lg font-bold text-slate-900">{isArabic ? "الإجمالي" : "Total"}: {total} EGP</p><a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" className="rounded-full bg-[#f8c928] px-7 py-3 font-bold text-slate-900 hover:bg-[#eeb51b]">{isArabic ? "جاهز للطلب؟" : "Ready to order?"}</a></div>
      </>}
    </div>
  </section>;
}

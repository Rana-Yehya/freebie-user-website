"use client";

import { useEffect, useMemo, useState } from "react";

type OrderItem = { id: string; name: string; price: number; quantity: number };
const COOKIE_NAME = "freebie_order";

function writeItems(items: OrderItem[]) {
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(items))}; path=/; max-age=2592000; samesite=lax`;
}

function readItems(): OrderItem[] {
  const value = document.cookie.split("; ").find((cookie) => cookie.startsWith(`${COOKIE_NAME}=`))?.split("=").slice(1).join("=");
  if (!value) return [];
  try { return JSON.parse(decodeURIComponent(value)) as OrderItem[]; } catch { return []; }
}

export default function OrderDock() {
  const [items, setItems] = useState<OrderItem[]>([]);
  const [expanded, setExpanded] = useState(false);
  const [language, setLanguage] = useState("en");
  const isArabic = language === "ar";
  const count = items.reduce((total, item) => total + item.quantity, 0);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);

  useEffect(() => {
    const update = () => { setItems(readItems()); setLanguage(document.cookie.includes("freebie_language=ar") ? "ar" : "en"); };
    update();
    window.addEventListener("freebie-cart-change", update);
    return () => window.removeEventListener("freebie-cart-change", update);
  }, []);

  const save = (next: OrderItem[]) => {
    setItems(next);
    writeItems(next);
  };

  if (!count) return null;
  const message = `${isArabic ? "مرحباً، أود طلب:" : "Hello, I would like to order:"}\n${items.map((item) => `${item.name} × ${item.quantity} — ${item.price * item.quantity} EGP`).join("\n")}\n${isArabic ? "الإجمالي" : "Total"}: ${total} EGP`;

  return (
    <aside className="fixed bottom-4 left-1/2 z-40 w-[min(94vw,620px)] -translate-x-1/2 rounded-3xl border border-amber-200 bg-[#fffaf0] p-3 shadow-[0_16px_50px_rgba(97,71,18,.2)]" aria-label={isArabic ? "سلة الطلب" : "Order basket"}>
      {expanded && <div className="mb-3 max-h-52 overflow-y-auto border-b border-amber-100 pb-2">
        {items.map((item) => <div className="flex items-center gap-2 py-2 text-sm" key={item.id}>
          <span className="min-w-0 flex-1 truncate font-medium">{item.name}</span>
          <button aria-label={isArabic ? "تقليل الكمية" : "Decrease quantity"} onClick={() => save(items.map((entry) => entry.id === item.id ? { ...entry, quantity: Math.max(1, entry.quantity - 1) } : entry))} className="rounded-full bg-amber-100 px-2">−</button>
          <span>{item.quantity}</span>
          <button aria-label={isArabic ? "زيادة الكمية" : "Increase quantity"} onClick={() => save(items.map((entry) => entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry))} className="rounded-full bg-amber-100 px-2">+</button>
          <button aria-label={isArabic ? "حذف المنتج" : "Remove item"} onClick={() => save(items.filter((entry) => entry.id !== item.id))} className="rounded-full px-2 text-rose-600">×</button>
        </div>)}
      </div>}
      <div className="flex items-center gap-3">
        <button className="min-w-0 flex-1 text-left" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
          <span className="block text-sm font-bold text-slate-900">{isArabic ? `${count} منتجات · ${total} ج.م` : `${count} ${count === 1 ? "item" : "items"} · ${total} EGP`}</span>
          <span className="text-xs text-slate-600">{isArabic ? "عرض وتعديل طلبك" : "Review or edit your order"}</span>
        </button>
        <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" className="shrink-0 rounded-full bg-[#f8c928] px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-[#eeb51b]">{isArabic ? "جاهز للطلب؟" : "Ready to order?"}</a>
      </div>
    </aside>
  );
}

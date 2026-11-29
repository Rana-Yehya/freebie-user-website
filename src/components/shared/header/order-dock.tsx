"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type OrderItem = { id: string; name: string; price: number; quantity: number; imageUrl?: string; giftMessage?: string };
const GIFT_CARD_ID = "freebie-gift-card";
const GIFT_CARD_IMAGE = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-HKo8fLQy9IHPDRlNgJKW97vZxTBbHs.png";
const COOKIE_NAME = "freebie_order";

function writeItems(items: OrderItem[]) {
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(items))}; path=/; max-age=2592000; samesite=lax`;
}

function readItems(): OrderItem[] {
  const value = document.cookie.split("; ").find((cookie) => cookie.startsWith(`${COOKIE_NAME}=`))?.split("=").slice(1).join("=");
  if (!value) return [];
  try { return JSON.parse(decodeURIComponent(value)) as OrderItem[]; } catch { return []; }
}

export default function OrderDock({ onClose }: { onClose: () => void }) {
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
  const message = `${isArabic ? "مرحباً، أود طلب:" : "Hello, I would like to order:"}\n${items.map((item) => `${item.name} × ${item.quantity} — ${item.price * item.quantity} EGP${item.giftMessage ? `\n${isArabic ? "رسالة البطاقة" : "Gift note"}: ${item.giftMessage}` : ""}`).join("\n")}\n${isArabic ? "الإجمالي" : "Total"}: ${total} EGP`;

  return (
    <aside className="fixed bottom-4 left-1/2 z-40 w-[min(94vw,620px)] -translate-x-1/2 rounded-3xl border border-amber-200 bg-[#fffaf0] p-3 pr-12 shadow-[0_16px_50px_rgba(97,71,18,.2)] animate-dock-in" aria-label={isArabic ? "سلة الطلب" : "Order basket"}>
      <button type="button" onClick={onClose} aria-label={isArabic ? "إغلاق سلة الطلب" : "Close order basket"} className="absolute right-3 top-3 z-20 rounded-full px-2 py-1 text-lg leading-none text-slate-600 transition hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700">×</button>
      {expanded && <div className="mb-3 max-h-64 overflow-y-auto border-b border-amber-100 pb-2 animate-slide-in">
        <div className="sticky top-0 z-10 flex justify-end bg-[#fffaf0] pb-1"><button type="button" onClick={() => setExpanded(false)} aria-label={isArabic ? "طي سلة الطلب" : "Collapse order details"} className="rounded-full px-3 py-1 text-lg leading-none text-slate-600 transition hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700">−</button></div>
        {items.map((item) => <div className="flex items-center gap-2 py-2 text-sm" key={item.id}>
          <Image src={item.imageUrl ?? (item.id === GIFT_CARD_ID ? GIFT_CARD_IMAGE : "/hero.png")} alt="" width={40} height={40} className="size-10 rounded-lg object-cover" />
          <span className="min-w-0 flex-1 truncate font-medium">{item.name}</span>
          <button aria-label={isArabic ? "تقليل الكمية" : "Decrease quantity"} onClick={() => save(items.map((entry) => entry.id === item.id ? { ...entry, quantity: Math.max(1, entry.quantity - 1) } : entry))} className="rounded-full bg-amber-100 px-2">−</button>
          <span>{item.quantity}</span>
          <button aria-label={isArabic ? "زيادة الكمية" : "Increase quantity"} onClick={() => save(items.map((entry) => entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry))} className="rounded-full bg-amber-100 px-2">+</button>
          <button aria-label={isArabic ? "حذف المنتج" : "Remove item"} onClick={() => save(items.filter((entry) => entry.id !== item.id))} className="rounded-full px-2 text-rose-600">×</button>
        </div>)}
        <label className="flex cursor-pointer items-center gap-2 py-2 text-sm font-semibold text-slate-800">
          <input type="checkbox" checked={items.some((item) => item.id === GIFT_CARD_ID)} onChange={(event) => save(event.target.checked ? [...items, { id: GIFT_CARD_ID, name: "Freebie Handwritten Gift Card", price: 30, quantity: 1, imageUrl: GIFT_CARD_IMAGE, giftMessage: "" }] : items.filter((item) => item.id !== GIFT_CARD_ID))} className="size-4 accent-amber-500" />
          {isArabic ? "أضف بطاقة هدية مكتوبة بخط اليد — 30 ج.م" : "Add a handwritten gift card — 30 EGP"}
        </label>
        {items.some((item) => item.id === GIFT_CARD_ID) && <label className="block text-xs font-medium text-slate-700">{isArabic ? "رسالتك للبطاقة" : "Your gift card message"}<textarea rows={2} value={items.find((item) => item.id === GIFT_CARD_ID)?.giftMessage ?? ""} onChange={(event) => save(items.map((item) => item.id === GIFT_CARD_ID ? { ...item, giftMessage: event.target.value } : item))} className="mt-1 w-full resize-y rounded-xl border border-amber-200 bg-white p-2 text-sm" placeholder={isArabic ? "اكتب رسالتك هنا..." : "Write your note or signature..."} /></label>}
        <Link href="/cart" className="pointer-events-auto mt-3 inline-flex text-sm font-semibold text-amber-900 underline underline-offset-4">{isArabic ? "عرض السلة كاملة" : "View full cart"}</Link>
      </div>}
      <div className="flex items-center gap-3">
        <button className="min-w-0 flex-1 text-left" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
          <span className="block text-sm font-bold text-slate-900">{isArabic ? `${count} منتجات · ${total} ج.م` : `${count} ${count === 1 ? "item" : "items"} · ${total} EGP`}</span>
          <span className="block text-xs text-slate-600">{isArabic ? "عرض وتعديل طلبك" : "Review or edit your order"}</span>
          <span className="block text-[11px] text-slate-500">{isArabic ? "تُضاف رسوم التوصيل لاحقاً" : "Delivery fees added later"}</span>
        </button>
        <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" className="shrink-0 rounded-full bg-[#f8c928] px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-[#eeb51b]">{isArabic ? "جاهز للطلب؟" : "Ready to order?"}</a>
      </div>
    </aside>
  );
}

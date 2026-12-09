"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type OrderItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
  giftMessage?: string;
};
const GIFT_CARD_ID = "freebie-gift-card";
const GIFT_CARD_IMAGE =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-HKo8fLQy9IHPDRlNgJKW97vZxTBbHs.png";
const COOKIE_NAME = "freebie_order";

function writeItems(items: OrderItem[]) {
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(items))}; path=/; max-age=2592000; samesite=lax`;
}
function readItems(): OrderItem[] {
  const value = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(`${COOKIE_NAME}=`))
    ?.split("=")
    .slice(1)
    .join("=");
  if (!value) return [];
  try {
    return JSON.parse(decodeURIComponent(value)) as OrderItem[];
  } catch {
    return [];
  }
}

export default function OrderDock({
  onClose,
  openRequest = 0,
}: {
  onClose: () => void;
  openRequest?: number;
}) {
  const [items, setItems] = useState<OrderItem[]>([]);
  const [expanded, setExpanded] = useState(false);
  const [language, setLanguage] = useState("en");
  const isArabic = language === "ar";
  const count = items.reduce((total, item) => total + item.quantity, 0);
  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  useEffect(() => {
    const update = () => {
      setItems(readItems());
      setLanguage(
        document.cookie.includes("freebie_language=ar") ? "ar" : "en",
      );
    };
    update();
    window.addEventListener("freebie-cart-change", update);
    return () => window.removeEventListener("freebie-cart-change", update);
  }, []);
  useEffect(() => {
    if (openRequest > 0) setExpanded(true);
  }, [openRequest]);

  const save = (next: OrderItem[]) => {
    const hasProducts = next.some((item) => item.id !== GIFT_CARD_ID);
    const normalized = hasProducts
      ? next
      : next.filter((item) => item.id !== GIFT_CARD_ID);
    setItems(normalized);
    writeItems(normalized);
    window.dispatchEvent(new Event("freebie-cart-change"));
  };
  if (!count) return null;
  const currency = isArabic ? "ج.م" : "EGP";
  const message = `${isArabic ? "مرحباً، أود طلب:" : "Hello, I would like to order:"}\n${items.map((item) => `${item.name} × ${item.quantity} — ${item.price * item.quantity} ${currency}${item.giftMessage ? `\n${isArabic ? "رسالة البطاقة" : "Gift note"}: ${item.giftMessage}` : ""}`).join("\n")}\n${isArabic ? "الإجمالي" : "Total"}: ${total} ${currency}`;

  return (
    <aside
      dir={isArabic ? "rtl" : "ltr"}
      className="animate-dock-in fixed bottom-3 left-1/2 z-40 flex max-h-[min(78vh,640px)] w-[calc(100vw-1rem)] max-w-[620px] -translate-x-1/2 flex-col overflow-hidden rounded-3xl border border-amber-200 bg-[#fffaf0] p-3 shadow-[0_16px_50px_rgba(97,71,18,.2)] sm:bottom-4 sm:w-[min(94vw,620px)] sm:p-4"
      aria-label={isArabic ? "سلة الطلب" : "Order basket"}
    >
      <div className="flex shrink-0 items-center gap-2">
        <button
          className="min-w-0 flex-1 rounded-xl py-1 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
          onClick={() => setExpanded((open) => !open)}
          aria-expanded={expanded}
        >
          <span className="block text-xs font-bold text-slate-900 sm:text-sm">
            {isArabic
              ? `${count} منتجات · ${total} ج.م`
              : `${count} ${count === 1 ? "item" : "items"} · ${total} EGP`}
          </span>
          <span className="block text-[11px] text-slate-600 sm:text-xs">
            {isArabic ? "عرض وتعديل طلبك" : "Review or edit your order"}
          </span>
        </button>
        <a
          href={`https://wa.me/${process.env.NEXT_PUBLIC_PHONE_NUMBER}?text=${encodeURIComponent(message)}`}
          target="_blank"
          id="ready-to-order-btn"
          rel="noreferrer"
          className="shrink-0 rounded-full bg-[#f8c928] px-3 py-2 text-xs font-bold text-slate-900 transition hover:bg-[#eeb51b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800 sm:px-5 sm:py-3 sm:text-sm"
        >
          {isArabic ? "جاهز للطلب؟" : "Ready to order?"}
        </a>
        <button
          type="button"
          onClick={onClose}
          aria-label={isArabic ? "إغلاق سلة الطلب" : "Close order basket"}
          className="shrink-0 rounded-full px-2 py-1 text-lg leading-none text-slate-600 transition hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
        >
          ×
        </button>
      </div>
      {expanded && (
        <>
          <div className="mt-2 min-h-0 flex-1 overflow-y-auto border-t border-amber-100 pt-2">
            {items.map((item) => (
              <div
                className="flex items-center gap-2 py-2 text-xs text-slate-900 sm:text-sm"
                key={item.id}
              >
                <img
                  src={
                    item.imageUrl ??
                    (item.id === GIFT_CARD_ID ? GIFT_CARD_IMAGE : "/hero.png")
                  }
                  alt=""
                  width={40}
                  height={40}
                  className={`size-10 shrink-0 rounded-lg bg-amber-50 ${item.id === GIFT_CARD_ID ? "object-contain p-1" : "object-cover"}`}
                />
                <span className="min-w-0 flex-1 truncate font-medium">
                  {item.name}
                </span>
                <button
                  aria-label={isArabic ? "تقليل الكمية" : "Decrease quantity"}
                  onClick={() =>
                    save(
                      items.map((entry) =>
                        entry.id === item.id
                          ? {
                              ...entry,
                              quantity: Math.max(1, entry.quantity - 1),
                            }
                          : entry,
                      ),
                    )
                  }
                  className="rounded-full bg-amber-100 px-2"
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  aria-label={isArabic ? "زيادة الكمية" : "Increase quantity"}
                  onClick={() =>
                    save(
                      items.map((entry) =>
                        entry.id === item.id
                          ? { ...entry, quantity: entry.quantity + 1 }
                          : entry,
                      ),
                    )
                  }
                  className="rounded-full bg-amber-100 px-2"
                >
                  +
                </button>
                <button
                  aria-label={isArabic ? "حذف المنتج" : "Remove item"}
                  onClick={() =>
                    save(items.filter((entry) => entry.id !== item.id))
                  }
                  className="rounded-full px-2 text-rose-600"
                >
                  ×
                </button>
              </div>
            ))}
            {items.some((item) => item.id !== GIFT_CARD_ID) && (
              <label className="flex cursor-pointer items-center gap-2 py-2 text-xs font-semibold text-slate-800 sm:text-sm">
                <input
                  type="checkbox"
                  checked={items.some((item) => item.id === GIFT_CARD_ID)}
                  onChange={(event) =>
                    save(
                      event.target.checked
                        ? [
                            ...items,
                            {
                              id: GIFT_CARD_ID,
                              name: isArabic
                                ? "بطاقة هدية مكتوبة بخط اليد من فريبي"
                                : "Freebie Handwritten Gift Card",
                              price: 30,
                              quantity: 1,
                              imageUrl: GIFT_CARD_IMAGE,
                              giftMessage: "",
                            },
                          ]
                        : items.filter((item) => item.id !== GIFT_CARD_ID),
                    )
                  }
                  className="size-4 accent-amber-500"
                />
                {isArabic
                  ? "أضف بطاقة هدية مكتوبة بخط اليد — 30 ج.م"
                  : "Add a handwritten gift card — 30 EGP"}
              </label>
            )}
            {items.some((item) => item.id === GIFT_CARD_ID) && (
              <label className="block text-xs font-medium text-slate-700">
                {isArabic ? "رسالتك للبطاقة" : "Your gift card message"}
                <textarea
                  rows={2}
                  value={
                    items.find((item) => item.id === GIFT_CARD_ID)
                      ?.giftMessage ?? ""
                  }
                  onChange={(event) =>
                    save(
                      items.map((item) =>
                        item.id === GIFT_CARD_ID
                          ? { ...item, giftMessage: event.target.value }
                          : item,
                      ),
                    )
                  }
                  className="mt-1 w-full resize-y rounded-xl border border-amber-200 bg-white p-2 text-sm"
                  placeholder={
                    isArabic
                      ? "اكتب رسالتك هنا..."
                      : "Write your note or signature..."
                  }
                />
              </label>
            )}
          </div>
          <Link
            href="/cart"
            className="mt-2 inline-flex min-h-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 px-4 text-sm font-bold text-amber-950 underline-offset-4 hover:bg-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
          >
            {isArabic ? "عرض السلة كاملة" : "View full cart"}
          </Link>
        </>
      )}
      <p className="mt-1 text-center text-[10px] text-slate-500 sm:text-[11px]">
        {isArabic ? "تُضاف رسوم التوصيل لاحقاً" : "Delivery fees added later"}
      </p>
    </aside>
  );
}

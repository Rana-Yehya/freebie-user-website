"use client";

import Link from "next/link";
import Image from "next/image";
import { catalogProducts } from "@/lib/catalog";
import { useEffect, useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
type Item = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
  giftMessage?: string;
};
const GIFT_CARD_IMAGE =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-HKo8fLQy9IHPDRlNgJKW97vZxTBbHs.png";
const GIFT_CARD_ID = "freebie-gift-card";
const COOKIE = "freebie_order";

function writeItems(items: Item[]) {
  document.cookie = `${COOKIE}=${encodeURIComponent(JSON.stringify(items))}; path=/; max-age=2592000; samesite=lax`;
}

function readItems(): Item[] {
  const value = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${COOKIE}=`))
    ?.split("=")
    .slice(1)
    .join("=");
  if (!value) return [];
  try {
    return JSON.parse(decodeURIComponent(value)) as Item[];
  } catch {
    return [];
  }
}

export default function CookieCartPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [isArabic, setIsArabic] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const displayItemName = (item: Item) => {
    if (!isArabic) return item.name;
    if (item.id === GIFT_CARD_ID) return "بطاقة هدية مكتوبة بخط اليد";
    const product = catalogProducts.find(
      (entry) => entry.name?.defaultName === item.name || entry.id === item.id,
    );
    return product?.name?.arName ?? item.name;
  };
  useEffect(() => {
    const arabic = document.cookie.includes("freebie_language=ar");
    const savedItems = readItems();
    const normalizedItems = savedItems.some((item) => item.id !== GIFT_CARD_ID)
      ? savedItems
      : savedItems.filter((item) => item.id !== GIFT_CARD_ID);
    if (normalizedItems.length !== savedItems.length)
      writeItems(normalizedItems);
    requestAnimationFrame(() => {
      setIsArabic(arabic);
      setItems(normalizedItems);
    });
  }, []);
  // useEffect(() => {
  //   const query = searchParams.toString();
  //   const pagePath = query ? `${pathname}?${query}` : pathname;

  //   window.dataLayer = window.dataLayer || [];
  //   window.dataLayer.push({
  //     event: "cart_page_view",
  //     page_path: pagePath,
  //     page_location: window.location.href,
  //     page_title: document.title,
  //   });
  // }, [pathname, searchParams]);
  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );
  const save = (next: Item[]) => {
    const hasProducts = next.some((item) => item.id !== GIFT_CARD_ID);
    const normalized = hasProducts
      ? next
      : next.filter((item) => item.id !== GIFT_CARD_ID);
    setItems(normalized);
    writeItems(normalized);
    window.dispatchEvent(new Event("freebie-cart-change"));
  };
  const message = `${isArabic ? "مرحباً، أود طلب:" : "Hello, I would like to order:"}\n${items.map((item) => `${displayItemName(item)} × ${item.quantity} — ${item.price * item.quantity} ${isArabic ? "ج.م" : "EGP"}${item.giftMessage ? `\n${isArabic ? "رسالة البطاقة" : "Gift note"}: ${item.giftMessage}` : ""}`).join("\n")}\n${isArabic ? "الإجمالي" : "Total"}: ${total} ${isArabic ? "ج.م" : "EGP"}`;

  return (
    <section className="min-h-[55vh] bg-[#fffaf0] px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl rounded-[2rem] border border-amber-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-sm font-bold uppercase tracking-[.18em] text-amber-700">
          {isArabic ? "طلبك" : "Your order"}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          {isArabic ? "سلة التسوق" : "Shopping cart"}
        </h1>
        {items.some((item) => item.id !== GIFT_CARD_ID) && (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
            <label className="flex cursor-pointer items-center gap-3 font-semibold text-slate-900">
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
                              ? "بطاقة هدية مكتوبة بخط اليد"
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
            {items.some((item) => item.id === GIFT_CARD_ID) && (
              <label className="mt-3 block text-sm font-medium text-slate-700">
                {isArabic ? "رسالتك للبطاقة" : "Your gift card message"}
                <textarea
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
                  rows={3}
                  className="mt-1 w-full resize-y rounded-xl border border-amber-200 bg-white p-3 text-slate-900 outline-none focus:ring-2 focus:ring-amber-300"
                  placeholder={
                    isArabic
                      ? "اكتب رسالتك هنا..."
                      : "Write your note or signature here..."
                  }
                />
              </label>
            )}
          </div>
        )}
        {items.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-slate-600">
              {isArabic
                ? "سلتك فارغة حالياً."
                : "Your basket is empty for now."}
            </p>
            <Link
              href="/product/search"
              className="mt-5 inline-flex rounded-full bg-[#f8c928] px-6 py-3 font-bold text-slate-900"
            >
              {isArabic ? "اكتشف المنتجات" : "Explore products"}
            </Link>
          </div>
        ) : (
          <>
            <ul className="mt-8 divide-y divide-amber-100">
              {items.map((item) => (
                <li
                  key={item.id}
                  dir={isArabic ? "rtl" : "ltr"}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-3 py-5 sm:grid-cols-[auto_minmax(0,1fr)_auto_auto]"
                >
                  <img
                    src={
                      item.imageUrl ??
                      catalogProducts.find((product) => product.id === item.id)
                        ?.mainImage?.secureUrl ??
                      "/hero.png"
                    }
                    alt={displayItemName(item)}
                    width={80}
                    height={80}
                    className={`size-16 rounded-xl sm:size-20 ${item.id === GIFT_CARD_ID ? "bg-amber-50 object-contain p-2" : "object-cover"}`}
                  />
                  <div className="min-w-0">
                    <span className="block break-words text-sm font-semibold leading-6 text-slate-900 sm:text-base">
                      {displayItemName(item)}
                    </span>
                    <p className="mt-1 text-sm text-slate-600">
                      {item.price} {isArabic ? "ج.م" : "EGP"}
                    </p>
                  </div>
                  <div className="col-span-2 flex items-center justify-between gap-3 rounded-2xl bg-amber-50 px-3 py-2 text-slate-900 sm:col-span-1 sm:justify-end">
                    <div className="flex items-center gap-3">
                      <button
                        aria-label={
                          isArabic ? "تقليل الكمية" : "Decrease quantity"
                        }
                        className="rounded-full px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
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
                      >
                        −
                      </button>
                      <span className="min-w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        aria-label={
                          isArabic ? "زيادة الكمية" : "Increase quantity"
                        }
                        className="rounded-full px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                        onClick={() =>
                          save(
                            items.map((entry) =>
                              entry.id === item.id
                                ? { ...entry, quantity: entry.quantity + 1 }
                                : entry,
                            ),
                          )
                        }
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() =>
                        save(items.filter((entry) => entry.id !== item.id))
                      }
                      className="rounded-full px-3 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-50"
                    >
                      {isArabic ? "حذف" : "Remove"}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-amber-100 pt-6">
              <div>
                <p className="text-lg font-bold text-slate-900">
                  {isArabic ? "الإجمالي" : "Total"}: {total}{" "}
                  {isArabic ? "ج.م" : "EGP"}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {isArabic
                    ? "تُضاف رسوم التوصيل لاحقاً."
                    : "Delivery fees will be added later."}
                </p>
              </div>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_PHONE_NUMBER}?text=${encodeURIComponent(message)}`}
                target="_blank"
                id="ready-to-order-btn"
                rel="noreferrer"
                className="rounded-full bg-[#f8c928] px-7 py-3 font-bold text-slate-900 hover:bg-[#eeb51b]"
              >
                {isArabic ? "جاهز للطلب؟" : "Ready to order?"}
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

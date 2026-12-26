"use client";
import Link from "next/link";
import { useStore } from "./store-provider";
import { displayName, money } from "@/lib/types";
import { SafeImage, Quantity } from "./product";
export function CartPanel({ mini = false }: { mini?: boolean }) {
  const {
    tr,
    lang,
    ready,
    catalog,
    lines,
    quantity,
    gift,
    setGift,
    total,
    orderUrl,
    count,
  } = useStore();
  if (!ready)
    return (
      <div role="status">{tr("Loading your cart…", "جاري تحميل السلة…")}</div>
    );
  if (catalog.mode !== "live")
    return (
      <div role="status">
        <h2>
          {tr("Catalog temporarily unavailable", "الكتالوج غير متاح مؤقتاً")}
        </h2>
        <p>
          {tr(
            "Your saved cart has not been changed. Please refresh and try again.",
            "لم تتغير سلتك المحفوظة. يرجى التحديث والمحاولة مجدداً.",
          )}
        </p>
        <button className="btn" onClick={() => location.reload()}>
          {tr("Retry", "إعادة المحاولة")}
        </button>
      </div>
    );
  return (
    <section className={mini ? "" : "cart-panel"}>
      <h1 className={mini ? "mini-title" : ""}>
        {mini
          ? tr(count + " items", "عدد القطع: " + count)
          : tr("Shopping cart", "سلة التسوق")}
      </h1>
      {lines.length === 0 ? (
        <>
          <p>{tr("Your cart is empty.", "سلتك فاضية.")}</p>
          <Link className="btn" href="/product/search">
            {tr("Browse products", "تصفح المنتجات")}
          </Link>
        </>
      ) : (
        <>
          <label className="gift-option">
            <input
              type="checkbox"
              checked={gift}
              onChange={(e) => setGift(e.target.checked)}
            />
            {tr(
              "Add a handwritten gift card — 30 EGP",
              "أضف بطاقة هدية بخط اليد — ٣٠ ج.م",
            )}
          </label>
          {lines.map((l) => {
            const p = catalog.products.find((p) => p.id === l.pid);
            return (
              <div className="cart-row" key={l.pid}>
                <SafeImage src={p?.img} alt={p ? displayName(p, lang) : ""} />
                <div className="flex-1">
                  {p ? (
                    <Link href={"/product/" + p.id}>
                      {displayName(p, lang)}
                    </Link>
                  ) : (
                    tr("Unavailable product", "منتج غير متاح")
                  )}
                  <p>
                    {p?.price != null
                      ? money(p.price, lang)
                      : tr("Unavailable", "غير متاح")}
                  </p>
                </div>
                <Quantity n={l.qty} set={(n) => quantity(l.pid, n)} />
                <button className="remove" onClick={() => quantity(l.pid, 0)}>
                  {tr("Remove", "حذف")}
                </button>
              </div>
            );
          })}
          <div className="cart-total">
            <div>
              <strong>
                {tr("Total", "الإجمالي")}: {money(total, lang)}
              </strong>
              <p>
                {tr(
                  "Delivery fees will be added later.",
                  "تُضاف مصاريف التوصيل لاحقاً.",
                )}
              </p>
            </div>
            {orderUrl ? (
              <a
                className="btn"
                target="_blank"
                rel="noopener noreferrer"
                href={orderUrl}
              >
                {tr("Ready to order?", "جاهز للطلب؟")}
              </a>
            ) : (
              <button className="btn" disabled>
                {tr("Ready to order?", "جاهز للطلب؟")}
              </button>
            )}
          </div>
          {mini && (
            <Link className="btn secondary" href="/cart">
              {tr("View full cart", "عرض السلة كاملة")}
            </Link>
          )}
        </>
      )}
    </section>
  );
}

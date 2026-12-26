"use client";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "./store-provider";
import { ProductCard, SafeImage } from "./product";
import { whatsapp } from "@/lib/config";
import {
  CategoryGrid,
  UpcomingCollection,
  RamadanFeature,
  HomepageFeelingSection,
  HomepagePackagingAndFuturePlans,
} from "./collections";
export function Unavailable() {
  const { tr } = useStore();
  return (
    <section className="status-panel" role="status">
      <h1>{tr("A little hiccup", "حدث خطأ مؤقت")}</h1>
      <p>
        {tr(
          "The catalog is temporarily unavailable. Your saved cart is safe.",
          "الكتالوج غير متاح مؤقتاً. سلتك المحفوظة آمنة.",
        )}
      </p>
      <button className="btn" onClick={() => location.reload()}>
        {tr("Try again", "حاول مجدداً")}
      </button>
      <Link href="/">{tr("Back to home", "العودة للرئيسية")}</Link>
    </section>
  );
}
export function Categories() {
  const { catalog, tr } = useStore();
  if (catalog.mode !== "live") return <Unavailable />;
  return (
    <section className="page-shell">
      <h1>{tr("Shop by category", "تسوق حسب القسم")}</h1>
      <p className="category-intro">
        {tr(
          "Find something special for every occasion.",
          "اكتشف هدايا مميزة لكل مناسبة.",
        )}
      </p>
      <CategoryGrid />
    </section>
  );
}
export function HomeSections() {
  const { catalog, tr } = useStore();
  return (
    <div className="page-shell home-sections" id="homeCollections">
      <HomepageFeelingSection />

      {catalog.mode === "live" ? (
        <section>
          <h2>{tr("Shop by category", "تسوق حسب القسم")}</h2>
          <p className="category-intro">
            {tr(
              "Find something special for every occasion.",
              "اكتشف هدايا مميزة لكل مناسبة.",
            )}
          </p>
          <CategoryGrid />
        </section>
      ) : (
        <Unavailable />
      )}
      <RamadanFeature />
      <HomepagePackagingAndFuturePlans />
    </div>
  );
}
export function ProductSearch({
  initialCategory = "",
  initialQuery = "",
}: {
  initialCategory?: string;
  initialQuery?: string;
}) {
  const { catalog, tr, lang } = useStore();
  const [category, setCategory] = useState(initialCategory),
    [q, setQ] = useState(initialQuery);
  if (catalog.mode !== "live") return <Unavailable />;
  const cats = catalog.categories;
  const selected = cats.find((c) => c.id === category);
  const root = selected?.parent_id || selected?.id;
  if (selected?.upcoming) return <UpcomingCollection category={selected} />;
  const items = catalog.products.filter(
    (p) =>
      !p.inquiryOnly &&
      (!category || p.categoryId === category || p.parentId === category) &&
      (!q ||
        [p.name, p.ar, p.desc, p.arDesc]
          .join(" ")
          .toLowerCase()
          .includes(q.toLowerCase())),
  );
  return (
    <section className="page-shell">
      <h1>{tr("Explore our gifts", "اكتشف هدايانا")}</h1>
      <input
        className="search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={tr("Search products", "ابحث عن المنتجات")}
        aria-label={tr("Search products", "ابحث عن المنتجات")}
      />
      <div className="filter-row">
        <button
          className={!category ? "selected" : ""}
          onClick={() => setCategory("")}
        >
          {tr("All", "الكل")}
        </button>
        {cats
          .filter((c) => !c.parent_id)
          .map((c) => (
            <button
              key={c.id}
              className={root === c.id ? "selected" : ""}
              onClick={() => setCategory(c.id)}
            >
              {c[lang === "ar" ? "name_ar" : "name_en"]}
            </button>
          ))}
      </div>
      {root && (
        <div className="filter-row">
          {cats
            .filter((c) => c.parent_id === root)
            .map((c) => (
              <button
                className={category === c.id ? "selected" : ""}
                key={c.id}
                onClick={() => setCategory(c.id)}
              >
                {c[lang === "ar" ? "name_ar" : "name_en"]}
              </button>
            ))}
        </div>
      )}
      <div className="product-grid">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      {!items.length && (
        <div className="status-panel">
          <h2>{tr("No gifts found", "لم يتم العثور على هدايا")}</h2>
          <button
            className="btn"
            onClick={() => {
              setCategory("");
              setQ("");
            }}
          >
            {tr("Clear filters", "مسح عوامل التصفية")}
          </button>
        </div>
      )}
    </section>
  );
}
export function About() {
  const { tr } = useStore();
  return (
    <section className="page-shell story-panel">
      <SafeImage
        src="/assets/freebie-about.webp"
        alt={tr("Friends exchanging gifts", "صديقتان تتبادلان الهدايا")}
      />
      <div>
        <small>
          {tr("A little more joy, for everyone", "فرحة أكتر لكل الناس")}
        </small>
        <h1>{tr("We are Freebie.", "إحنا فريبي.")}</h1>
        <p>
          {tr(
            "We believe a cool gift should never cost a fortune—and the person giving it should still feel the joy of choosing something truly special.",
            "مؤمنين إن الهدية الجميلة مش لازم تكون غالية، وإن اللي بيهدي يستمتع باختيار حاجة مميزة.",
          )}
        </p>
        <p>
          {tr(
            "That belief is at the heart of Freebie. We look for playful, thoughtful finds that feel personal, bring a smile, and make the moment memorable without stretching your budget.",
            "الفكرة دي هي أساس فريبي. بنختار حاجات لطيفة وشخصية ترسم ابتسامة وتخلي اللحظة ذكرى حلوة من غير ما تتجاوز ميزانيتك.",
          )}
        </p>
        <p>
          {tr(
            "A meaningful gift is not measured by its price tag; it is measured by how well it says, “I thought of you.”",
            "قيمة الهدية مش في سعرها، لكن في قد إيه بتقول: افتكرتك.",
          )}
        </p>
        <Link className="btn" href="/product/search">
          {tr("Find a little something", "اختار هدية صغيرة")}
        </Link>
      </div>
    </section>
  );
}
export function Policy({
  title,
  sections,
}: {
  title: [string, string];
  sections: string[][];
}) {
  const { tr } = useStore();
  return (
    <section className="policy-page page-shell">
      <h1>{tr(...title)}</h1>
      {sections.map(([en, ar, body, arBody]) => (
        <section key={en}>
          <h2>{tr(en, ar)}</h2>
          <p>{tr(body, arBody)}</p>
        </section>
      ))}
      {whatsapp() && (
        <a
          className="btn"
          href={whatsapp()}
          target="_blank"
          rel="noopener noreferrer"
        >
          {tr("Message us on WhatsApp", "راسلنا على واتساب")}
        </a>
      )}
    </section>
  );
}

"use client";

import Link from "next/link";
import { useStore } from "./store-provider";
import type { Category } from "@/lib/types";
import { SafeImage, Price } from "./product";

const artByCategory: Record<string, string> = {
  accessories: "accessories",
  "coloring-books": "coloring",
  "keepsake-boxes": "keepsakes",
  "photo-albums": "albums",
};

export function CategoryArtwork({ category }: { category: Category }) {
  const { lang } = useStore();
  const artwork =
    artByCategory[category.id] ||
    artByCategory[category.parent_id || ""] ||
    "coloring";
  return (
    <div
      className={"collection-art category-photo photo-" + artwork}
      role="img"
      aria-label={lang === "ar" ? category.name_ar : category.name_en}
    />
  );
}

export function CategoryGrid() {
  const { catalog, lang, tr } = useStore();
  return (
    <div className="collection-grid">
      {catalog.categories
        .filter((c) => !c.parent_id)
        .map((c) => (
          <Link
            className={"collection-card" + (c.upcoming ? " upcoming" : "")}
            key={c.id}
            href={"/product/search?categoryId=" + encodeURIComponent(c.id)}
          >
            <CategoryArtwork category={c} />
            {c.upcoming && (
              <span className="collection-badge">
                {tr("Coming soon", "قريباً")}
              </span>
            )}
            <div className="collection-content">
              <h3>{lang === "ar" ? c.name_ar : c.name_en}</h3>
              <p>{lang === "ar" ? c.description_ar : c.description_en}</p>
              <span className="collection-link">
                {c.upcoming
                  ? tr("Discover collection", "اكتشف المجموعة")
                  : tr("Explore collection", "تصفح المجموعة")}
              </span>
            </div>
          </Link>
        ))}
    </div>
  );
}

export function UpcomingCollection({ category }: { category: Category }) {
  const { tr, lang } = useStore();
  return (
    <section className="page-shell">
      <p className="collection-breadcrumb">
        <Link href="/">{tr("Home", "الرئيسية")}</Link> /{" "}
        {lang === "ar" ? category.name_ar : category.name_en}
      </p>
      <div className="coming-page">
        <CategoryArtwork category={category} />
        <div className="coming-copy">
          <span className="season-label">{tr("Coming soon", "قريباً")}</span>
          <h1>{lang === "ar" ? category.name_ar : category.name_en}</h1>
          <p>
            {lang === "ar" ? category.description_ar : category.description_en}
          </p>
          <p>
            {tr(
              "We’re working on this collection. It is not available to order yet.",
              "نعمل على تجهيز المجموعة. غير متاحة للطلب حالياً.",
            )}
          </p>
          <Link className="btn" href="/category">
            {tr("Back to categories", "العودة إلى الأقسام")}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function RamadanFeature() {
  const { catalog, tr, lang } = useStore();
  const feature =
    catalog.products.find((p) => p.id === "RAMADAN-PLANNER") ||
    catalog.products.find((p) => p.occasion === "Ramadan");
  if (!feature) return null;
  const name = lang === "ar" ? feature.ar : feature.name;
  const label =
    feature.id === "RAMADAN-PLANNER"
      ? tr("View Ramadan planner", "شاهد بلانر رمضان")
      : tr("Explore Ramadan gifts", "اكتشف هدايا رمضان");
  return (
    <section className="ramadan-season" id="ramadanOccasion">
      <div className="ramadan-copy">
        <span className="season-label">
          {tr("Occasion · Ramadan", "مناسبة · رمضان")}
        </span>
        <h2>{name}</h2>
        <p>{lang === "ar" ? feature.arDesc : feature.desc}</p>
        {feature.price !== null && !feature.inquiryOnly && (
          <div className="ramadan-feature-price">
            <Price product={feature} />
          </div>
        )}
        <Link className="btn planner-cta" href="/occasions/ramadan">
          {label}
        </Link>
      </div>
      <Link
        className="ramadan-planner-art"
        aria-label={label}
        href="/occasions/ramadan"
      >
        <SafeImage src={feature.img} alt={name} />
      </Link>
    </section>
  );
}

export function HomepageFeelingSection() {
  const { tr } = useStore();
  const values = [
    [
      tr("Picked with care", "مختارة بعناية"),
      tr(
        "Distinctive little finds that make everyday moments feel special.",
        "اختيارات بسيطة ومميزة تخلي اللحظات اليومية أجمل.",
      ),
    ],
    [
      tr("Lovely gifts, fair prices", "هدايا جميلة بأسعار مناسبة"),
      tr(
        "Thoughtful surprises that feel special without stretching your budget.",
        "مفاجآت من القلب تفرّح أحبابك من غير ما تتجاوز ميزانيتك.",
      ),
    ],
    [
      tr("A personal touch", "لمسة شخصية"),
      tr(
        "Choose something that feels just right for the person you love.",
        "اختار هدية تحس إنها معمولة مخصوص للشخص اللي بتحبه.",
      ),
    ],
  ];
  return (
    <div className="home-stories">
      <section className="feeling-section">
        <div className="feeling-photo">
          <img
            className="story-image story-feeling"
            src="/assets/freebie-packaging-elegant.png"
            alt={tr(
              "Freebie’s honeycomb gift boxes with satin ribbon and the original bee logo",
              "علب هدايا فريبي بتصميم خلية النحل وشريطة ساتان ولوجو فريبي الأصلي",
            )}
            width="1448"
            height="1086"
            loading="lazy"
          />
          <h2>
            {tr("A little joy. A lovely memory.", "فرحة صغيرة. ذكرى جميلة.")}
          </h2>
        </div>
        <div className="feeling-copy">
          <span className="story-kicker">
            {tr("The Freebie feeling", "إحساس فريبي")}
          </span>
          <h2>
            {tr(
              "A special gift shouldn’t cost a fortune",
              "الهدية المميزة مش لازم تكون غالية",
            )}
          </h2>
          <p className="story-lead">
            {tr(
              "We believe a lovely gift should never cost a fortune—and choosing it should still feel personal, thoughtful and uniquely yours.",
              "بنؤمن إن الهدية الجميلة مش لازم تكون غالية، وإن اختيارها لازم يكون شخصي، من القلب، ومميز بطريقتك.",
            )}
          </p>
          <div className="feeling-values">
            {values.map(([title, description]) => (
              <div className="feeling-value" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function HomepagePackagingAndFuturePlans() {
  const { tr, catalog } = useStore();
  const future = catalog.categories.filter((c) => !c.parent_id && c.upcoming);
  return (
    <div className="home-stories">
      <section className="personal-section">
        <div className="personal-copy">
          <span className="story-kicker">
            {tr("A little extra love", "حب زيادة شوية")}
          </span>
          <h2>
            {tr("Make every gift feel personal", "خلي كل هدية ليها طابع خاص")}
          </h2>
          <p>
            <strong>
              {tr(
                "A little note from you, tucked inside.",
                "رسالة صغيرة منك، جوه الهدية.",
              )}
            </strong>
            <br />
            {tr("A little card. A lot of love.", "كارت صغير. وحب كبير.")}
          </p>
          <p>
            {tr(
              "Every Freebie box can hold a special card, ready for your own words. It opens like a little book, with a delicate satin tie to keep it snug and safe.",
              "كل علبة من فريبي ممكن يكون جواها كارت خاص لكلماتك. بيتفتح زي كتاب صغير، ومعاه شريطة ساتان رقيقة تحافظ عليه.",
            )}
          </p>
          <p>
            {tr(
              "Your gift card can include a handwritten message or signature, making it a keepsake of its own.",
              "اكتب رسالة بخط الإيد أو توقيعك على كارت الهدية، وخليه ذكرى مميزة لوحده.",
            )}
          </p>
          <div className="personal-price">
            {tr(
              "Add a handwritten gift card for 30 EGP.",
              "أضف كارت هدية بخط اليد مقابل ٣٠ جنيه.",
            )}
          </div>
          <Link className="btn" href="/category">
            {tr("Shop gifts", "تسوق الهدايا")}
          </Link>
        </div>
        <img
          className="story-image story-note"
          src="/assets/freebie-gift-card.webp"
          alt={tr(
            "Original Freebie gift card and its printed Arabic message",
            "كارت الإهداء الأصلي من فريبي والرسالة العربية المطبوعة",
          )}
          width="750"
          height="560"
          loading="lazy"
        />
      </section>
      <section className="future-section">
        <div className="future-copy">
          <span className="story-kicker">
            {tr("What’s coming next", "الجديد اللي جاي")}
          </span>
          <h2>
            {tr("More ways to make", "طرق أكتر تفرّح")}
            <br />
            {tr("someone’s day", "اللي بتحبهم")}
          </h2>
          <p>
            {tr(
              "We’re growing our little world of happy surprises. Look out for beautifully crafted keepsake boxes and photo albums to hold your favorite memories.",
              "بنوسع عالمنا الصغير من المفاجآت الجميلة. استنوا صناديق الذكريات وألبومات الصور اللي هتحفظ أجمل لحظاتكم.",
            )}
          </p>
          <div className="future-chips">
            {future.map((c) => (
              <Link
                key={c.id}
                href={"/product/search?categoryId=" + encodeURIComponent(c.id)}
              >
                {tr(c.name_en, c.name_ar)}
              </Link>
            ))}
          </div>
          <Link className="btn future-button" href="/category">
            {tr("Explore categories", "اكتشف الأقسام")}
          </Link>
        </div>
        <div className="future-rings" aria-hidden="true" />
      </section>
    </div>
  );
}

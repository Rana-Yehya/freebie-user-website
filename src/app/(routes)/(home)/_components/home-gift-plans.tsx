"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function HomeGiftPlans() {
  const [isArabic, setIsArabic] = useState(false);
  useEffect(() => {
    const readLanguage = () =>
      setIsArabic(document.cookie.includes("freebie_language=ar"));
    readLanguage();
    window.addEventListener("freebie-cart-change", readLanguage);
    return () =>
      window.removeEventListener("freebie-cart-change", readLanguage);
  }, []);
  return (
    <section
      className="page-enter bg-[#fff9e9] py-12 sm:py-20"
      aria-labelledby="gift-plans-title"
    >
      <div className="mx-auto grid max-w-4xl gap-8 px-4 sm:px-6 lg:px-8">
        <article className="grid overflow-hidden rounded-[2rem] border border-amber-200 bg-white shadow-sm sm:grid-cols-[1.1fr_.9fr]">
          <div className="p-6 sm:p-10">
            <span className="rounded-full bg-amber-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-900">
              {isArabic ? "لمسة حب إضافية" : "A little extra love"}
            </span>
            <h2
              id="gift-plans-title"
              className="mt-6 text-2xl font-bold text-slate-900 sm:text-4xl"
            >
              {isArabic
                ? "اجعل كل هدية شخصية ومميزة"
                : "Make every gift feel personal"}
            </h2>
            <p className="mt-4 whitespace-pre-line leading-7 text-slate-600">
              {isArabic
                ? "ملاحظة صغيرة منك، نخبئها بالداخل. بطاقة صغيرة، وحب كبير. يمكن أن يحتوي كل صندوق من Freebie على بطاقة خاصة جاهزة لكلماتك. تُفتح ككتاب صغير، وتُربط بشريط ساتان رقيق ليبقى كل شيء آمناً. زي قطرات العسل... هديتك هنا عشان نضيف حلاوة ليومك. بطاقتك قابلة للتخصيص برسالة أو توقيع بخط اليد لتصبح تذكاراً مميزاً. أضف بطاقة هدية مكتوبة بخط اليد مقابل 30 ج.م."
                : "A little note from you, tucked inside.\nA little card. A lot of love.\nEvery Freebie box can hold a special card, ready for your own words. It opens like a little book, with a dainty satin tie to keep it snug and safe.\nزي قطرات العسل... هديتك هنا عشان نضيف حلاوة ليومك\nYour gift card is editable and can include a handwritten message or signature, making it a keepsake of its own. Add a handwritten gift card for 30 EGP."}
            </p>
            <Link
              href="/product/search"
              className="mt-7 inline-flex rounded-full bg-[#f8c928] px-6 py-3 font-bold text-slate-900 transition hover:bg-[#eeb51b]"
            >
              {isArabic ? "تسوّق الهدايا" : "Shop gifts"}
            </Link>
          </div>
          <div className="relative flex min-h-64 items-center justify-center bg-amber-50 sm:min-h-full">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-HKo8fLQy9IHPDRlNgJKW97vZxTBbHs.png"
              alt={
                isArabic
                  ? "بطاقة هدية Freebie مربوطة بشريط"
                  : "Freebie handwritten gift card tied with a satin ribbon"
              }
              sizes="(max-width: 640px) 100vw, 40vw"
              className="absolute inset-0 h-full w-full object-contain object-center p-6 sm:p-10 unoptimized"
            />
          </div>
        </article>
        <article className="relative overflow-hidden rounded-[2rem] bg-[#f8c928] p-8 sm:p-10">
          <div
            className="absolute -right-12 -top-14 size-56 rounded-full border-[28px] border-white/25"
            aria-hidden="true"
          />
          <p className="text-sm font-bold uppercase tracking-[.2em] text-amber-950">
            {isArabic ? "قريباً" : "What’s coming next"}
          </p>
          <h3 className="mt-4 max-w-lg text-2xl font-bold leading-tight text-slate-900 sm:text-4xl">
            {isArabic
              ? "طرق أكثر لإسعاد من تحب"
              : "More ways to make someone’s day"}
          </h3>
          <p className="mt-4 max-w-lg leading-7 text-slate-800">
            {isArabic
              ? "نوسّع عالم المفاجآت السعيدة بكتب تلوين ممتعة للأطفال، وإكسسوارات جميلة للفتيات، والمزيد من الهدايا الشخصية."
              : "We’re growing our little world of happy surprises with playful kids’ coloring books, lovely accessories for girls, and even more personalized keepsakes."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {(isArabic
              ? ["كتب تلوين", "إكسسوارات للفتيات", "هدايا شخصية"]
              : ["Coloring books", "Girls’ accessories", "Personalized gifts"]
            ).map((item) => (
              <span
                key={item}
                className="rounded-full border border-amber-950/15 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-900"
              >
                {item}
              </span>
            ))}
          </div>
          <Link
            href="/product/search"
            className="mt-8 inline-flex rounded-full border-2 border-slate-900 px-6 py-3 font-bold text-slate-900 transition hover:bg-slate-900 hover:text-white"
          >
            {isArabic ? "اكتشف الأقسام" : "Explore categories"}
          </Link>
        </article>
      </div>
    </section>
  );
}

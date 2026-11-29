"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function HomeGiftPlans() {
  const [isArabic, setIsArabic] = useState(false);
  useEffect(() => {
    const readLanguage = () => setIsArabic(document.cookie.includes("freebie_language=ar"));
    readLanguage();
    window.addEventListener("freebie-cart-change", readLanguage);
    return () => window.removeEventListener("freebie-cart-change", readLanguage);
  }, []);
  return (
    <section className="bg-[#fff9e9] py-20" aria-labelledby="gift-plans-title">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
        <article className="rounded-[2rem] border border-amber-200 bg-white p-8 shadow-sm sm:p-10">
          <span className="rounded-full bg-amber-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-900">{isArabic ? "لمسة حب إضافية" : "A little extra love"}</span>
          <h2 id="gift-plans-title" className="mt-6 text-3xl font-bold text-slate-900 sm:text-4xl">{isArabic ? "اجعل كل هدية شخصية ومميزة" : "Make every gift feel personal"}</h2>
          <p className="mt-4 leading-7 text-slate-600">{isArabic ? "بطاقات الهدايا قابلة للتعديل، ويمكنك إضافة رسالة شخصية وتوقيع بخط اليد لتجعل اللحظة خاصة بك." : "Our gift cards are editable, so you can add a personal message and a signature-style handwritten note to make the moment yours."}</p>
          <Link href="/product/search" className="mt-7 inline-flex rounded-full bg-[#f8c928] px-6 py-3 font-bold text-slate-900 transition hover:bg-[#eeb51b]">{isArabic ? "اختر هدية مميزة" : "Find a thoughtful gift"}</Link>
        </article>
        <article className="relative overflow-hidden rounded-[2rem] bg-[#f8c928] p-8 sm:p-10">
          <div className="absolute -right-12 -top-14 size-56 rounded-full border-[28px] border-white/25" aria-hidden="true" />
          <p className="text-sm font-bold uppercase tracking-[.2em] text-amber-950">{isArabic ? "قريباً" : "What’s coming next"}</p>
          <h3 className="mt-4 max-w-lg text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">{isArabic ? "طرق أكثر لإسعاد من تحب" : "More ways to make someone’s day"}</h3>
          <p className="mt-4 max-w-lg leading-7 text-slate-800">{isArabic ? "نوسّع عالم المفاجآت السعيدة بكتب تلوين ممتعة للأطفال، وإكسسوارات جميلة للفتيات، والمزيد من الهدايا الشخصية." : "We’re growing our little world of happy surprises with playful kids’ coloring books, lovely accessories for girls, and even more personalized keepsakes."}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {(isArabic ? ["كتب تلوين", "إكسسوارات للفتيات", "هدايا شخصية"] : ["Coloring books", "Girls’ accessories", "Personalized gifts"]).map((item) => <span key={item} className="rounded-full border border-amber-950/15 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-900">{item}</span>)}
          </div>
          <Link href="/category" className="mt-8 inline-flex rounded-full border-2 border-slate-900 px-6 py-3 font-bold text-slate-900 transition hover:bg-slate-900 hover:text-white">{isArabic ? "اكتشف الأقسام" : "Explore categories"}</Link>
        </article>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";

export default function HomeReasonsToBuy() {
  const [isArabic, setIsArabic] = useState(false);
  useEffect(() => {
    const syncLanguage = () => setIsArabic(document.cookie.includes("freebie_language=ar"));
    syncLanguage();
    window.addEventListener("freebie-cart-change", syncLanguage);
    return () => window.removeEventListener("freebie-cart-change", syncLanguage);
  }, []);

  const features = isArabic
    ? [
        ["اختيرت بحب", "هدايا لطيفة تجعل اللحظات الصغيرة أكثر تميزاً."],
        ["لكل مناسبة", "مفاجآت مدروسة لأعياد الميلاد وكل لحظة تستحق الاحتفال."],
        ["لمسة شخصية", "أضف رسالتك واجعل هديتك تعبّر عنك."],
      ]
    : [
        ["Picked with love", "Lovely finds that make little moments feel special."],
        ["Made for moments", "Thoughtful surprises for birthdays and everyday celebrations."],
        ["A personal touch", "Add your message and make every gift feel like yours."],
      ];

  return (
    <section className="bg-[#fffaf0] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="relative min-h-[310px] overflow-hidden rounded-[2rem] bg-[#f8c928] p-5 sm:min-h-[440px] sm:p-8">
          <img src="/about.png" alt={isArabic ? "هدايا فريبي المميزة" : "A selection of joyful Freebie gifts"} className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
          <p className="absolute bottom-6 left-6 right-6 text-2xl font-bold text-white sm:text-3xl">{isArabic ? "فرحة صغيرة، ذكرى كبيرة" : "A little joy. A lovely memory."}</p>
        </div>
        <div>
          <span className="inline-flex rounded-full bg-amber-100 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-amber-900">{isArabic ? "هدية بروح فريبي" : "The Freebie feeling"}</span>
          <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">{isArabic ? "اجعل يوم شخص ما أكثر إشراقاً" : "Make someone’s day a little brighter"}</h2>
          <p className="mt-4 text-slate-600">{isArabic ? "نختار هدايا مليئة بالبهجة لتصل مشاعرك بأجمل طريقة." : "We curate joyful gifts that help your thoughtfulness arrive in the sweetest way."}</p>
          <div className="mt-8 grid gap-3">
            {features.map(([title, description]) => <article key={title} className="rounded-2xl border border-amber-100 bg-white p-5"><h3 className="font-bold text-slate-900">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{description}</p></article>)}
          </div>
        </div>
      </div>
    </section>
  );
}

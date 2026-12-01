"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function HomeReasonsToBuy() {
  const [isArabic, setIsArabic] = useState(false);
  useEffect(() => {
    const syncLanguage = () =>
      setIsArabic(document.cookie.includes("freebie_language=ar"));
    syncLanguage();
    window.addEventListener("freebie-cart-change", syncLanguage);
    return () =>
      window.removeEventListener("freebie-cart-change", syncLanguage);
  }, []);

  const features = isArabic
    ? [
        ["اختيرت بحب", "هدايا مميزة تمنح لحظاتك الصغيرة معنى أكبر."],
        ["فرحة بسعر لطيف", "اختيارات جميلة ومدروسة تناسب ميزانيتك."],
        ["لمسة شخصية", "هدية تشبه من تحب، وتُظهر كم فكرت فيه."],
      ]
    : [
        [
          "Picked with care",
          "Distinctive little finds that make everyday moments feel special.",
        ],
        [
          "Lovely gifts, fair prices",
          "Thoughtful surprises that feel special without stretching your budget.",
        ],
        [
          "A personal touch",
          "Choose something that feels just right for the person you love.",
        ],
      ];

  return (
    <section className="page-enter bg-[#fffaf0] py-12 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="relative min-h-[310px] overflow-hidden rounded-[2rem] bg-slate-100 sm:min-h-[440px]">
          <img
            src="/freebie-feeling.png"
            alt={
              isArabic
                ? "هدايا فريبي المميزة"
                : "A selection of joyful Freebie gifts"
            }
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
          <p className="absolute bottom-6 left-6 right-6 text-2xl font-bold text-white sm:text-3xl">
            {isArabic
              ? "فرحة صغيرة، ذكرى كبيرة"
              : "A little joy. A lovely memory."}
          </p>
        </div>
        <div>
          <span className="inline-flex rounded-full bg-amber-100 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-amber-900">
            {isArabic ? "هدية بروح فريبي" : "The Freebie feeling"}
          </span>
          <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            {isArabic
              ? "هدية مميزة، دون أن تكلفك الكثير"
              : "A special gift shouldn’t cost a fortune"}
          </h2>
          <p className="mt-4 text-slate-600">
            {isArabic
              ? "نؤمن أن الهدية الجميلة لا ينبغي أن تكلفك الكثير، وأن يشعر من يهديها بتميز اختياره وفرحة تقديمها."
              : "We believe a lovely gift should never cost a fortune—and choosing it should still feel personal, thoughtful, and uniquely yours."}
          </p>
          <div className="mt-8 grid gap-3">
            {features.map(([title, description]) => (
              <article
                key={title}
                className="rounded-2xl border border-amber-100 bg-white p-5"
              >
                <h3 className="font-bold text-slate-900">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

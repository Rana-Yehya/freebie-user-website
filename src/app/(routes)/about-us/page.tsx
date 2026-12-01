import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Freebie",
  description:
    "Meet Freebie: thoughtful, one-of-a-kind-feeling gifts that make giving joyful and accessible.",
};

export default function AboutUs() {
  return (
    <main className="bg-[#fffaf0]">
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <div className="relative mx-auto w-full max-w-xl overflow-hidden rounded-[2rem] shadow-xl shadow-amber-950/10">
          <img
            src="/about.png"
            alt="A friend giving a thoughtfully wrapped gift"
            width={900}
            height={900}
            className="aspect-square w-full object-cover"
            priority
          />
        </div>
        <div className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-800">
            A little more joy, for everyone
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            We are Freebie.
          </h1>
          <div className="mt-6 h-1 w-20 rounded-full bg-amber-400" />
          <p className="mt-7 text-lg leading-8 text-slate-700">
            We believe a cool gift should never cost a fortune—and the person
            giving it should still feel the joy of choosing something truly
            special.
          </p>
          <p className="mt-5 leading-7 text-slate-600">
            That belief is at the heart of Freebie. We look for playful,
            thoughtful finds that feel personal, bring a smile, and make the
            moment memorable without stretching your budget.
          </p>
          <p className="mt-5 leading-7 text-slate-600">
            From little surprises to gifts for the occasions that matter, our
            collection is made for showing people you care. Because a meaningful
            gift is not measured by its price tag; it is measured by how well it
            says, “I thought of you.”
          </p>
          <p className="mt-5 leading-7 text-slate-600">
            We are here to make giving feel easy, joyful, and a little more
            you—one lovely find at a time.
          </p>
          <Link
            href="/category"
            className="mt-8 inline-flex min-h-12 items-center rounded-full bg-amber-400 px-7 font-bold text-slate-950 transition hover:bg-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2"
          >
            Find a little something
          </Link>
        </div>
      </section>
    </main>
  );
}
